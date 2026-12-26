import type { ComponentApi } from '../../knowledge/schema.ts'
import type { Finding, Framework } from '../index.ts'

import { getKnowledge } from '../../__tests__/helpers.ts'
import { Knowledge } from '../../knowledge/load.ts'
import { reviewCode } from '../index.ts'
import { destructuredNames, propSuggestions } from '../template.ts'

function withoutTailwind(): Knowledge {
  return new Knowledge(getKnowledge().fragments.map(loaded => ({
    ...loaded,
    fragment: { ...loaded.fragment, tailwind: undefined },
  })))
}

function withLegacyPlugins(): Knowledge {
  return new Knowledge(getKnowledge().fragments.map(loaded => ({
    ...loaded,
    fragment: {
      ...loaded.fragment,
      docs: loaded.fragment.docs.map(doc => doc.id === 'plugins/toast'
        ? { ...doc, symbols: ['ToastPlugin'] }
        : doc),
    },
  })))
}

function withoutReveal(): Knowledge {
  return new Knowledge(getKnowledge().fragments.map(loaded => ({
    ...loaded,
    fragment: {
      ...loaded.fragment,
      docs: loaded.fragment.docs.filter(doc => doc.id !== 'directives/reveal'),
    },
  })))
}

function withReveal(): Knowledge {
  return new Knowledge(getKnowledge().fragments.map(loaded => ({
    ...loaded,
    fragment: {
      ...loaded.fragment,
      docs: [...loaded.fragment.docs, { ...loaded.fragment.docs[0]!, id: 'directives/reveal', symbols: ['vReveal'] }],
    },
  })))
}

function review(code: string, filename = 'Test.vue', framework?: Framework): Finding[] {
  return reviewCode(code, {
    knowledge: getKnowledge(),
    filename,
    framework,
  })
}

function rulesOf(code: string, filename = 'Test.vue', framework?: Framework): string[] {
  return review(code, filename, framework).map(finding => finding.rule)
}

function template(markup: string): string {
  return `<template>\n${markup}\n</template>\n`
}

describe('given the unknown-component rule', () => {
  describe('when a Maz tag is neither a component nor an icon', () => {
    it('then it reports it with suggestions', () => {
      const [finding] = review(template('<MazButon />'))

      expect(finding.rule).toBe('unknown-component')
      expect(finding.severity).toBe('error')
      expect(finding.suggestion).toContain('`MazBtn`')
    })

    it('then it suggests searching when nothing is close', () => {
      expect(review(template('<MazQwxzvQwxzvQwxzv />'))[0].suggestion).toContain('search_docs')
    })
  })

  describe('when the tag is a component, an icon, a kebab-case or a lazy Nuxt component', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazBtn>x</MazBtn><maz-btn variant="outline">x</maz-btn><LazyMazBtn variant="soft">x</LazyMazBtn><MazTrash class="size-5" />'))).toEqual([])
    })
  })

  describe('when the SFC imports the tag under another name', () => {
    it('then the tag is checked as the imported maz-ui component or icon', () => {
      const sfc = (script: string, markup: string): string => `<script setup lang="ts">\n${script}\n</script>\n${template(markup)}`

      expect(rulesOf(sfc('import { MazComputerDesktop as MazScreenIcon } from \'@maz-ui/icons/static/MazComputerDesktop\'', '<MazScreenIcon class="size-5" />'))).toEqual([])
      expect(rulesOf(sfc('import MazFancy from \'./MazFancy.vue\'\nimport type { Foo } from \'./types\'', '<MazFancy :anything="1" />'))).toEqual([])
      expect(rulesOf(sfc('import Btn, { type MazBtnProps } from \'maz-ui/components/MazBtn\'', '<Btn colour="primary">x</Btn>'))).toEqual(['unknown-prop'])
      expect(rulesOf(sfc('import { MazBtn as Action } from \'maz-ui/components\'', '<Action colour="primary">x</Action><button>x</button>'))).toEqual(['unknown-prop', 'prefer-maz-component'])
    })
  })

  describe('when a script imports an unknown component path', () => {
    it('then it reports it', () => {
      expect(rulesOf('import MazButon from \'maz-ui/components/MazButon\'', 'a.ts')).toEqual(['unknown-component'])
      expect(review('import MazQwxzvQwxzv from \'maz-ui/components/MazQwxzvQwxzv\'', 'a.ts')[0].suggestion).toContain('search_docs')
    })
  })
})

describe('given propSuggestions', () => {
  const component = {
    name: 'MazFake',
    props: [
      { name: 'iconPosition' },
      { name: 'leftIcon' },
      { name: 'modelValue' },
    ],
  } as ComponentApi

  describe('when several props contain the words of the unknown name', () => {
    it('then the shortest come first', () => {
      expect(propSuggestions('icon', component)).toEqual(['leftIcon', 'iconPosition'])
    })
  })

  describe('when props containing the words are not wanted', () => {
    it('then only the synonyms and the typos are suggested', () => {
      expect(propSuggestions('icon', component, { containing: false })).toEqual([])
      expect(propSuggestions('value', component, { containing: false })).toEqual(['modelValue'])
    })
  })
})

describe('given the unknown-prop rule', () => {
  describe('when a prop is close to a real one', () => {
    it('then it suggests the real prop', () => {
      const [finding] = review(template('<MazBtn colour="primary">x</MazBtn>'))

      expect(finding.rule).toBe('unknown-prop')
      expect(finding.suggestion).toContain('`color`')
    })
  })

  describe('when a prop name comes from another library', () => {
    it.each([
      ['<MazSelect items="[]" :options="o" label="l" />', '`options`'],
      ['<MazBtn rounded>x</MazBtn>', '`rounded-size`'],
      ['<MazCheckbox checked />', '`v-model`'],
      ['<MazBtn is-loading>x</MazBtn>', '`loading`'],
      ['<MazInput left-icon="x" label="l" />', '`start-icon`'],
    ])('then %s suggests %s', (markup, suggestion) => {
      const [finding] = review(template(markup))

      expect(finding.rule).toBe('unknown-prop')
      expect(finding.suggestion).toContain(suggestion)
    })
  })

  describe('when a bound prop does not exist', () => {
    it('then it reports it', () => {
      expect(rulesOf(template('<MazBtn :qwxzv="true">x</MazBtn>'))).toEqual(['unknown-prop'])
    })
  })

  describe('when attributes are HTML passthrough attributes', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazBtn id="a" data-test="x" aria-label="y" title="t" class="flex" style="margin: 0" :key="1" :class="x" v-bind="attrs">x</MazBtn>'))).toEqual([])
    })
  })

  describe('when attributes are reserved by Vue', () => {
    it.each(['ref="action"', ':ref="setRef"', 'key="a"', ':key="id"', 'is="vue:MazBtn"'])('then %s is not reported', (attribute) => {
      expect(rulesOf(template(`<MazBtn ${attribute}>x</MazBtn>`))).toEqual([])
    })
  })

  describe('when the component forwards its attributes to another component', () => {
    it('then the props of the receiving components are accepted', () => {
      expect(rulesOf(template('<MazDropdown icon="trash" :items="items" variant="outline" /><MazSelectCountry label="l" debounce /><MazDatePicker label="l" hint="h" error /><MazInputPhoneNumber label="l" hint="h" success />'))).toEqual([])
    })

    it('then the values of the forwarded props are checked', () => {
      expect(rulesOf(template('<MazDropdown icon="trassh" :items="items" />'))).toEqual(['unknown-icon'])
    })

    it('then a prop of none of them is reported', () => {
      expect(rulesOf(template('<MazDropdown :qwxzv="1" :items="items" />'))).toEqual(['unknown-prop'])
    })
  })

  describe('when an HTML attribute has a prop counterpart', () => {
    it('then it says the attribute is only forwarded and suggests the prop', () => {
      const [finding] = review(template('<MazInput label="l" autofocus />'))

      expect(finding.rule).toBe('unknown-prop')
      expect(finding.message).toContain('only forwarded as an HTML attribute')
      expect(finding.suggestion).toContain('`auto-focus`')
    })
  })

  describe('when the prop exists in kebab-case or camelCase', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazBtn text-color="primary" :textColor="color">x</MazBtn>'))).toEqual([])
    })
  })
})

describe('given the invalid-prop-value rule', () => {
  describe('when a static value is not accepted', () => {
    it('then it lists the accepted values and the closest one', () => {
      const [finding] = review(template('<MazBtn color="primay">x</MazBtn>'))

      expect(finding.rule).toBe('invalid-prop-value')
      expect(finding.suggestion).toContain('"primary"')
      expect(finding.suggestion).toContain('Did you mean "primary"?')
    })
  })

  describe('when a bound string literal is not accepted', () => {
    it('then it is reported', () => {
      expect(rulesOf(template('<MazBtn :color="\'red\'">x</MazBtn>'))).toEqual(['invalid-prop-value'])
    })
  })

  describe('when the value is accepted or dynamic', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazBtn color="secondary" :size="size">x</MazBtn>'))).toEqual([])
    })
  })
})

describe('given the free colors of the data components', () => {
  describe('when a data component gets a hex, a color function or a variable', () => {
    it.each([
      '<MazBadge color="#e11d48">x</MazBadge>',
      '<MazBadge color="oklch(0.7 0.15 20)">x</MazBadge>',
      '<MazProgressBar :value="3" color="var(--brand)" />',
      '<MazAvatar caption="Louis Mazel" color="#e11d48" />',
      '<MazIndicator color="rgb(34 197 94)" />',
      '<MazCardSpotlight color="color-mix(in srgb, red, blue)">x</MazCardSpotlight>',
      '<MazCircularProgressBar :percentage="40" color="#e11d48" />',
      '<MazTimeline :steps="steps" color="var(--brand)" />',
      '<MazBadge :color="\'#e11d48\'">x</MazBadge>',
    ])('then %s is accepted', (markup) => {
      expect(rulesOf(template(markup))).toEqual([])
    })
  })

  describe('when a data component gets a named color', () => {
    it('then it asks for a theme color or a free CSS color', () => {
      const [finding] = review(template('<MazBadge color="red">x</MazBadge>'))

      expect(finding.rule).toBe('invalid-prop-value')
      expect(finding.suggestion).toContain('free CSS color')
      expect(finding.suggestion).toContain('"primary"')
    })
  })

  describe('when a data component gets a theme color', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazBadge color="success">x</MazBadge>'))).toEqual([])
    })
  })

  describe('when an interface component gets a free color', () => {
    it('then it is reported and the hint names the components that accept one', () => {
      const [finding] = review(template('<MazBtn color="#e11d48">x</MazBtn>'))

      expect(finding.rule).toBe('invalid-prop-value')
      expect(finding.suggestion).toContain('MazBadge')
      expect(finding.suggestion).toContain('a role of the interface')
    })
  })

  describe('when a default palette class is used on a data component', () => {
    it('then it stays flagged', () => {
      expect(rulesOf(template('<MazBadge class="bg-blue-500">x</MazBadge>'))).toContain('theme-colors')
    })
  })
})

describe('given the boolean-prop-string rule', () => {
  describe('when a boolean prop receives "false"', () => {
    it('then it is an error', () => {
      const [finding] = review(template('<MazBtn disabled="false">x</MazBtn>'))

      expect(finding.rule).toBe('boolean-prop-string')
      expect(finding.severity).toBe('error')
    })
  })

  describe('when a boolean prop receives "true"', () => {
    it('then it is an info', () => {
      expect(review(template('<MazBtn disabled="true">x</MazBtn>'))[0].severity).toBe('info')
    })
  })

  describe('when a boolean prop is set alone or bound', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazBtn disabled :loading="false">x</MazBtn>'))).toEqual([])
    })
  })
})

describe('given the unknown-model rule', () => {
  describe('when the v-model argument does not exist', () => {
    it('then it lists the available models', () => {
      const [finding] = review(template('<MazSelect v-model:qwxzv="x" :options="o" label="l" />'))

      expect(finding.rule).toBe('unknown-model')
      expect(finding.suggestion).toContain('`v-model`')
    })
  })

  describe('when the component has no model', () => {
    it('then it says so', () => {
      expect(review(template('<MazAvatar v-model="x" />'))[0].suggestion).toBe('MazAvatar has no v-model.')
    })
  })

  describe('when the model exists', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazSelect v-model="x" v-model:open="o" :options="[]" label="l" />'))).toEqual([])
    })
  })
})

describe('given the unknown-event rule', () => {
  describe('when an event is a typo of a declared or native event', () => {
    it('then it is an error with a suggestion', () => {
      const [finding] = review(template('<MazBtn @clik="go">x</MazBtn>'))

      expect(finding.rule).toBe('unknown-event')
      expect(finding.severity).toBe('error')
      expect(finding.suggestion).toBe('Did you mean `@click`?')
    })
  })

  describe('when an event is unrelated to any event', () => {
    it('then it is a warning listing the events', () => {
      const [finding] = review(template('<MazDialog @qwxzvqwxzv="go" />'))

      expect(finding.severity).toBe('warning')
      expect(finding.suggestion).toContain('`@open`')
    })

    it('then it explains that DOM events still work when the component declares none', () => {
      expect(review(template('<MazCarousel @qwxzvqwxzv="go">x</MazCarousel>'))[0].suggestion).toContain('none (DOM events like @click still work)')
    })
  })

  describe('when update:x targets a missing prop', () => {
    it('then it is an error', () => {
      expect(rulesOf(template('<MazDialog @update:qwxzv="go" />'))).toEqual(['unknown-event'])
      expect(review(template('<MazCarousel @update:qwxzv="go">x</MazCarousel>'))[0].suggestion).toBe('Events: none.')
    })
  })

  describe('when the event is declared, native, an update of a prop or dynamic', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazDialog @open="a" @click="b" @keyup.enter="c" @update:model-value="d" @update:title="e" @[name]="f" />'))).toEqual([])
    })
  })
})

describe('given the unknown-slot rule', () => {
  describe('when a named slot does not exist', () => {
    it('then it suggests the closest slot', () => {
      const [finding] = review(template('<MazAvatar><template #captions>x</template></MazAvatar>'))

      expect(finding.rule).toBe('unknown-slot')
      expect(finding.suggestion).toBe('Did you mean `#caption`?')
    })

    it('then it lists the slots when nothing is close', () => {
      expect(review(template('<MazAvatar v-slot:qwxzvqwxzv>x</MazAvatar>'))[0].suggestion).toContain('`#caption`')
    })
  })

  describe('when the component has no slot', () => {
    it('then the default slot is accepted and a named one lists none', () => {
      expect(rulesOf(template('<MazSidebarSeparator v-slot>x</MazSidebarSeparator>'))).toEqual([])
      expect(review(template('<MazSidebarSeparator><template #title>x</template></MazSidebarSeparator>'))[0].suggestion).toBe('Slots: none.')
    })
  })

  describe('when the slots exist or are dynamic', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazAvatar><template #caption>x</template><template #[slotName]>y</template><div>z</div></MazAvatar>'))).toEqual([])
    })
  })

  describe('when a slot of the component has a computed name', () => {
    it('then the names that follow its pattern are accepted', () => {
      expect(rulesOf(template('<MazTable><template #cell-name="{ value }">{{ value }}</template><template #cell-createdAt>x</template></MazTable>'))).toEqual([])
      expect(rulesOf(template('<MazTable><template #cell->x</template></MazTable>'))).toEqual(['unknown-slot'])
    })
  })

  describe('when a component forwards its v-model to an inner component', () => {
    it('then the v-model is accepted', () => {
      expect(rulesOf(template('<MazDrawer v-model="open">x</MazDrawer>'))).toEqual([])
    })
  })
})

describe('given the unknown-icon rule', () => {
  describe('when an imported icon does not exist', () => {
    it('then it is reported with suggestions', () => {
      const [finding] = review('import { MazTrashh, LazyMazXMark } from \'@maz-ui/icons\'', 'a.ts')

      expect(finding.rule).toBe('unknown-icon')
      expect(finding.message).toContain('MazTrashh')
      expect(finding.suggestion).toContain('`MazTrash`')
    })
  })

  describe('when the icon is imported from a static path', () => {
    it('then the path name is checked', () => {
      expect(rulesOf('import { MazQwxzvQwxzvQwxzv } from \'@maz-ui/icons/static/MazQwxzvQwxzvQwxzv\'', 'a.ts')).toEqual(['unknown-icon'])
      expect(review('import { MazQwxzvQwxzvQwxzv } from \'@maz-ui/icons/static/MazQwxzvQwxzvQwxzv\'', 'a.ts')[0].suggestion).toContain('find_icons')
    })
  })

  describe('when the icon is imported from the path of the package root', () => {
    it('then the path name is checked', () => {
      expect(rulesOf('import { MazQwxzvQwxzvQwxzv } from \'@maz-ui/icons/MazQwxzvQwxzvQwxzv\'', 'a.ts')).toEqual(['unknown-icon'])
    })
  })

  describe('when the icons exist', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('import { MazTrash } from \'@maz-ui/icons/lazy/MazTrash\'\nimport { iconList } from \'@maz-ui/icons/icon-list\'', 'a.ts')).toEqual([])
    })
  })

  describe('when the imports are not icons', () => {
    it('then nothing is reported', () => {
      const code = [
        'import { MazIconsResolver } from \'@maz-ui/icons/resolvers\'',
        'import { MazUiIcons } from \'@maz-ui/icons/vite\'',
        'import { MazIconLoading, MazIconPrimitive } from \'@maz-ui/icons/vue\'',
        'import type { MazIconPrimitiveProps } from \'@maz-ui/icons/vue\'',
      ].join('\n')

      expect(rulesOf(code, 'a.ts')).toEqual([])
    })

    it('then their tags are not reported', () => {
      const code = `<script setup lang="ts">\nimport { MazIconPrimitive } from '@maz-ui/icons/vue'\n</script>\n${template('<MazIconPrimitive name="trash" />')}`

      expect(rulesOf(code)).toEqual([])
    })
  })
})

describe('given the icon names of the icon props', () => {
  function reviewIcons(markup: string, registered = true): Finding[] {
    return reviewCode(template(markup), {
      knowledge: getKnowledge(),
      filename: 'Test.vue',
      icons: {
        names: new Set(['x-mark', 'trash', 'app:hero']),
        registered,
      },
    })
  }

  describe('when a name does not exist', () => {
    it('then it is reported with the closest names', () => {
      const [finding] = reviewIcons('<MazIcon icon="x-mak" />')

      expect(finding.rule).toBe('unknown-icon')
      expect(finding.severity).toBe('error')
      expect(finding.message).toContain('MazIcon renders the fallback icon')
      expect(finding.suggestion).toContain('"x-mark"')
    })

    it('then a bound string and the other icon props are checked', () => {
      expect(reviewIcons('<MazBtn :start-icon="\'trashh\'" end-icon="qwxzvqwxzv">x</MazBtn>').map(finding => finding.suggestion)).toEqual([
        'Did you mean "trash"? Search with `find_icons`.',
        'Search with `find_icons({ query: "..." })`, or add the SVG to the icons folder of the project (`src/icons`).',
      ])
    })
  })

  describe('when the names exist, have an unknown prefix or are not names', () => {
    it('then nothing is reported', () => {
      expect(reviewIcons('<MazIcon icon="x-mark" fallback="app:hero" /><MazSvg icon="mdi:home" /><MazIcon icon="/icons/star.svg" /><MazIcon :icon="MazStar" />')).toEqual([])
    })
  })

  describe('when no names are given', () => {
    it('then the names of maz-ui are checked', () => {
      expect(rulesOf(template('<MazIcon icon="x-mark" /><MazIcon icon="x-marc" />'))).toEqual(['unknown-icon'])
    })
  })

  describe('when the project does not register the names', () => {
    it('then it is reported once per file', () => {
      expect(reviewIcons('<MazIcon icon="x-mark" /><MazIcon icon="trash" />', false).map(finding => [finding.rule, finding.severity])).toEqual([
        ['unregistered-icon-names', 'info'],
      ])
    })
  })
})

describe('given a native element that handles the drop of files', () => {
  describe('when it listens to a drag and drop event', () => {
    it.each([
      ['<div @drop.prevent="onDrop">x</div>'],
      ['<div v-on:dragover.prevent="onOver">x</div>'],
    ])('then %s suggests useDropzone', (markup) => {
      const [finding] = review(template(markup))

      expect(finding).toMatchObject({ rule: 'prefer-ecosystem', severity: 'info' })
      expect(finding.suggestion).toContain('useDropzone')
    })
  })
})

describe('given the prefer-maz-component rule', () => {
  describe('when native elements are used', () => {
    it.each([
      ['<button>x</button>', 'MazBtn', 'warning'],
      ['<select></select>', 'MazSelect', 'warning'],
      ['<textarea></textarea>', 'MazTextarea', 'warning'],
      ['<dialog></dialog>', 'MazDialog', 'warning'],
      ['<table></table>', 'MazTable', 'info'],
      ['<progress></progress>', 'MazLoadingBar', 'info'],
      ['<details></details>', 'MazAccordion', 'info'],
      ['<input>', 'MazInput', 'warning'],
      ['<input type="email">', 'MazInput', 'warning'],
      ['<input type="checkbox">', 'MazCheckbox', 'warning'],
      ['<input type="radio">', 'MazRadio', 'warning'],
      ['<input type="range">', 'MazSlider', 'warning'],
      ['<input type="file">', 'MazDropzone', 'info'],
      ['<input type="tel">', 'MazInputPhoneNumber', 'warning'],
      ['<input type="number">', 'MazInputNumber', 'warning'],
      ['<input type="date">', 'MazDatePicker', 'warning'],
    ])('then %s suggests %s', (markup, component, severity) => {
      const [finding] = review(template(markup))

      expect(finding.rule).toBe('prefer-maz-component')
      expect(finding.severity).toBe(severity)
      expect(finding.suggestion).toContain(component)
    })
  })

  describe('when a tab list is built by hand', () => {
    it.each([
      ['<div role="tablist"><MazBtn>A</MazBtn><MazBtn>B</MazBtn></div>'],
      ['<nav role="tablist" class="flex flex-col"><MazBtn role="tab">A</MazBtn></nav>'],
    ])('then %s suggests MazTabsBar', (markup) => {
      const [finding] = review(template(markup))

      expect(finding).toMatchObject({ rule: 'prefer-maz-component', severity: 'warning' })
      expect(finding.suggestion).toContain('MazTabsBar')
      expect(finding.suggestion).toContain('orientation="vertical"')
    })
  })

  describe('when a button is a clickable card or a hit area', () => {
    it.each([
      ['a block inside', '<button><div>Title</div></button>'],
      ['a title and a subtitle', '<button><span>Title</span><span>Subtitle</span></button>'],
      ['an icon, a title and a subtitle in a wrapper', '<button><MazTrash /><span class="flex-1"><b>Title</b><span>Subtitle</span></span></button>'],
      ['a component that is not an icon', '<button><AccountAvatar name="Ana" /> Ana</button>'],
      ['an image', '<button><img src="/a.png" alt=""></button>'],
      ['no content', '<button class="absolute inset-0" aria-label="Close" />'],
    ])('then %s is not reported', (_, markup) => {
      expect(rulesOf(template(markup))).toEqual([])
    })
  })

  describe('when a button holds a label, or an icon and a label', () => {
    it.each([
      ['a text', '<button>{{ label }}</button>'],
      ['an icon and a text', '<button><MazTrash class="size-4" /> Delete</button>'],
      ['a text and a chevron', '<button><span>More</span><MazChevronDown /></button>'],
      ['a dot and a text', '<button><i class="size-2 rounded-full" /> Live</button>'],
      ['a dynamic icon and a text', '<button><component :is="icon" /> Open</button>'],
      ['a sentence with formatting', '<button><span>Score <b>12</b> <em>pts</em></span></button>'],
    ])('then %s suggests MazBtn', (_, markup) => {
      expect(rulesOf(template(markup))).toEqual(['prefer-maz-component'])
    })
  })

  describe('when native elements have no maz-ui equivalent', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div><input type="hidden"><input type="submit"><input type="color"><a href="/">x</a></div>'))).toEqual([])
    })
  })
})

describe('given the inline-svg rule', () => {
  describe('when an svg draws paths', () => {
    it('then it suggests an icon', () => {
      expect(rulesOf(template('<svg viewBox="0 0 24 24"><path d="M0 0" /></svg>'))).toEqual(['inline-svg'])
    })
  })

  describe('when an svg is a drawing, an animation or depends on data', () => {
    it.each([
      ['<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" /></svg>'],
      ['<svg viewBox="0 0 24 24"><line class="animate-pulse" x1="0" y1="0" x2="1" y2="1" /></svg>'],
      ['<svg viewBox="0 0 24 24"><circle stroke-dasharray="26 80" r="4" /></svg>'],
      ['<svg viewBox="0 0 24 24"><animate attributeName="r" /><circle r="4" /></svg>'],
      ['<svg viewBox="0 0 24 24"><line v-if="count > 1" x1="0" y1="0" x2="1" y2="1" /></svg>'],
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).toEqual([])
    })
  })

  describe('when an svg has no drawing child', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<svg><use href="#icon" /></svg>'))).toEqual([])
    })
  })
})

describe('given the icon-button-label rule', () => {
  describe('when a MazBtn only shows an icon', () => {
    it.each([
      ['<MazBtn :icon="MazTrash" />'],
      ['<MazBtn fab icon="/icons/trash.svg" />'],
      ['<MazBtn :start-icon="MazTrash" color="destructive"></MazBtn>'],
    ])('then %s is reported', (markup) => {
      expect(rulesOf(template(markup))).toEqual(['icon-button-label'])
    })
  })

  describe('when the button has a label or may receive one', () => {
    it.each([
      ['<MazBtn :icon="MazTrash" aria-label="Delete" />'],
      ['<MazBtn :icon="MazTrash" :aria-label="t(\'delete\')" />'],
      ['<MazBtn :start-icon="MazTrash" text="Delete" />'],
      ['<MazBtn :start-icon="MazTrash">Delete</MazBtn>'],
      ['<MazBtn :icon="MazTrash" v-bind="attrs" />'],
      ['<MazBtn color="primary" />'],
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).toEqual([])
    })
  })
})

describe('given the internal-prefix rule', () => {
  describe('when a class uses the maz: prefix', () => {
    it('then it is an error with the unprefixed class', () => {
      const [finding] = review(template('<div class="maz:flex hover:maz:bg-primary"></div>'))

      expect(finding.rule).toBe('internal-prefix')
      expect(finding.suggestion).toBe('Use `flex`.')
      expect(review(template('<div class="hover:maz:bg-primary"></div>'))[0].suggestion).toBe('Use `hover:bg-primary`.')
    })
  })

  describe('when classes are unprefixed', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div class="flex bg-primary"></div>'))).toEqual([])
    })
  })

  describe('when the code is the source of the maz-ui repository', () => {
    it('then the prefix is not reported and the other rules still are', () => {
      const findings = reviewCode(template('<div class="maz:flex hover:maz:bg-primary bg-red-500"></div>'), {
        knowledge: getKnowledge(),
        filename: 'Test.vue',
        internalSource: true,
      })

      expect(findings.map(finding => finding.rule)).toEqual(['theme-colors'])
      expect(reviewCode('.a { @apply maz:flex; }', { knowledge: getKnowledge(), filename: 'a.css', internalSource: true })).toEqual([])
    })
  })
})

describe('given the theme-colors rule', () => {
  describe('when default palette colors are used', () => {
    it.each([
      ['text-gray-600', '`text-foreground` (body text) or `text-muted` (secondary text)'],
      ['border-slate-200', '`border-divider`'],
      ['bg-zinc-100', '`bg-surface`'],
      ['ring-neutral-300', '`ring-foreground`'],
      ['bg-red-500', '`bg-destructive`'],
      ['text-blue-700', '`text-primary-700` or `text-info-700`'],
      ['hover:bg-green-50/50', '`bg-success-50`'],
    ])('then %s suggests %s', (className, suggestion) => {
      const [finding] = review(template(`<div class="${className}"></div>`))

      expect(finding.rule).toBe('theme-colors')
      expect(finding.suggestion).toContain(suggestion)
    })
  })

  describe('when white or black are used', () => {
    it('then it suggests surface or foreground colors', () => {
      expect(review(template('<div class="bg-white"></div>'))[0].suggestion).toContain('`bg-surface`')
      expect(review(template('<div class="text-black"></div>'))[0].suggestion).toContain('`text-foreground`')
    })
  })

  describe('when white text is on a theme color background', () => {
    it('then it suggests the foreground of that color', () => {
      const [finding] = review(template('<div class="bg-primary text-white"></div>'))

      expect(finding.rule).toBe('theme-colors')
      expect(finding.suggestion).toContain('`text-primary-foreground`')
    })
  })

  describe('when white or black text is on a fixed background', () => {
    it('then only the fixed background color is reported', () => {
      expect(rulesOf(template('<div class="bg-overlay/90 text-white"></div><div class="bg-[url(/a.png)] text-white"></div><div class="bg-linear-to-t from-overlay text-white"></div>'))).toEqual([])
      expect(rulesOf(template('<div class="bg-white text-black"></div>'))).toEqual(['theme-colors'])
    })

    it('then the background of a parent element is taken into account', () => {
      expect(rulesOf(template('<div class="bg-overlay"><p><span class="text-white/70">x</span></p></div>'))).toEqual([])
      expect(review(template('<div class="bg-primary"><span class="text-white">x</span></div>'))[0].suggestion).toContain('`text-primary-foreground`')
    })
  })

  describe('when the classes come from a class binding or a script string', () => {
    it('then they are checked too', () => {
      expect(rulesOf(template('<div :class="[active ? \'bg-blue-500\' : \'bg-surface\', { \'text-red-500\': error }]"></div>'))).toEqual(['theme-colors', 'theme-colors'])
      expect(rulesOf('const classes = \'flex bg-gray-100\'', 'a.ts')).toEqual(['theme-colors'])
    })
  })

  describe('when theme colors are used', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div class="bg-surface text-foreground border-divider bg-primary/50 text-muted"></div>'))).toEqual([])
    })
  })
})

describe('given the hardcoded-color rule', () => {
  describe('when a class uses an arbitrary color', () => {
    it('then it is reported', () => {
      expect(rulesOf(template('<div class="bg-[#1d90ff] text-[rgb(0,0,0)]"></div>'))).toEqual(['hardcoded-color', 'hardcoded-color'])
    })
  })

  describe('when a style attribute uses a literal color', () => {
    it('then it is reported', () => {
      expect(rulesOf(template('<div style="color: #fff; margin: 0"></div>'))).toEqual(['hardcoded-color'])
    })
  })

  describe('when CSS uses literal colors', () => {
    it('then it is reported once per declaration', () => {
      expect(rulesOf('.a { background: linear-gradient(#fff, #000); border-color: rgb(0 0 0); }', 'a.css')).toEqual(['hardcoded-color', 'hardcoded-color'])
    })
  })

  describe('when the literal color is black or white or is inside @keyframes', () => {
    it('then it is only an info', () => {
      const css = '.a { stroke: #fff; }\n@keyframes lock { from { stroke: #1d90ff; } to { opacity: 1; } }\n.b { color: #1d90ff; }'

      expect(review(css, 'a.css').map(finding => finding.severity)).toEqual(['info', 'info', 'warning'])
    })
  })

  describe('when CSS uses variables, custom properties, theme blocks or comments', () => {
    it('then nothing is reported', () => {
      const css = '/* color: #fff */\n.a { color: var(--maz-primary); --brand: #ff0; width: 10px; border-color: inherit; }\n@theme { --color-brand: #ff0000; }\n.b { background: var(--maz-surface, #fff); }'

      expect(rulesOf(css, 'a.css')).toEqual([])
    })
  })
})

describe('given the tailwind-v3 rule', () => {
  describe('when removed utilities are used', () => {
    it('then the right replacement is suggested', () => {
      expect(review(template('<div class="bg-opacity-50"></div>'))[0].suggestion).toContain('bg-primary/50')
      expect(review(template('<div class="flex-shrink-0"></div>'))[0].suggestion).toContain('shrink-0')
    })
  })

  describe('when v4 utilities are used', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div class="shrink-0 text-ellipsis"></div>'))).toEqual([])
    })
  })
})

describe('given the import rules', () => {
  describe('when a runtime value is imported from the maz-ui root', () => {
    it('then root-import is reported', () => {
      expect(rulesOf('import { MazBtn } from \'maz-ui\'', 'a.ts')).toEqual(['root-import'])
    })
  })

  describe('when types are imported from the maz-ui root', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('import type { MazColor } from \'maz-ui\'\nimport \'maz-ui/style.css\'', 'a.ts')).toEqual([])
    })
  })

  describe('when internal files are imported', () => {
    it('then internal-import is reported', () => {
      expect(rulesOf('import x from \'maz-ui/src/components/MazBtn.vue\'\nimport y from \'@maz-ui/utils/dist/index.mjs\'', 'a.ts')).toEqual(['internal-import', 'internal-import'])
    })
  })
})

describe('given the prefer-ecosystem and prefer-utils rules', () => {
  describe('when lodash helpers covered by @maz-ui/utils are imported', () => {
    it('then each covered helper is reported', () => {
      const findings = review('import { debounce, groupBy } from \'lodash-es\'\nimport throttle from \'lodash/throttle\'', 'a.ts')

      expect(findings.map(finding => finding.rule)).toEqual(['prefer-utils', 'prefer-utils'])
      expect(findings[0].suggestion).toContain('@maz-ui/utils/helpers/debounce')
    })
  })

  describe('when a whole package duplicates maz-ui', () => {
    it.each([
      ['vue-sonner', 'useToast'],
      ['@heroicons/vue/24/outline', '@maz-ui/icons'],
      ['floating-vue', 'vTooltip'],
      ['@vuepic/vue-datepicker', 'MazDatePicker'],
      ['js-cookie', 'cookie'],
      ['@fortawesome/vue-fontawesome', '@maz-ui/icons'],
      ['diff', 'MazCodeHighlight'],
      ['diff2html', 'diffLines'],
    ])('then %s suggests %s', (specifier, replacement) => {
      const [finding] = review(`import x from '${specifier}'`, 'a.ts')

      expect(finding.suggestion).toContain(replacement)
    })
  })

  describe('when VueUse functions with a maz-ui equivalent are imported', () => {
    it('then they are reported as info', () => {
      const findings = review('import { useWindowSize, useFetch, useTimeAgo, useClipboard } from \'@vueuse/core\'', 'a.ts')

      expect(findings).toHaveLength(3)
      expect(findings[2].suggestion).toContain('maz-ui/composables/useClipboard')
      expect(findings[0].severity).toBe('info')
    })
  })

  describe('when packages with a maz-ui equivalent are imported', () => {
    it.each([
      ['import copy from \'copy-to-clipboard\'', 'useClipboard'],
      ['import slugify from \'slugify\'', 'normalizeString'],
      ['import { paramCase } from \'change-case\'', 'kebabCase'],
      ['import equal from \'fast-deep-equal\'', 'isEqual'],
      ['import numeral from \'numeral\'', 'formatNumber'],
      ['import { parsePhoneNumber } from \'libphonenumber-js\'', 'formatPhoneNumber'],
      ['import VueCountdown from \'@chenfengyuan/vue-countdown\'', 'useTimer'],
      ['import VueLazyload from \'vue-lazyload\'', 'vLazyImg'],
      ['import vClickOutside from \'click-outside-vue3\'', 'vClickOutside'],
      ['import Hammer from \'hammerjs\'', 'useSwipe'],
      ['import PullToRefresh from \'pulltorefreshjs\'', 'MazPullToRefresh'],
      ['import autosize from \'autosize\'', 'MazTextarea'],
      ['import CurrencyInput from \'vue-currency-input\'', 'MazInputPrice'],
      ['import loadScript from \'load-script\'', 'ScriptLoader'],
      ['import { format } from \'timeago.js\'', 'useRelativeTime'],
      ['import { formatDistanceToNow } from \'date-fns\'', 'useRelativeTime'],
      ['import { deburr } from \'lodash-es\'', 'normalizeString'],
      ['import { useTextareaAutosize, useIntersectionObserver } from \'@vueuse/core\'', 'MazTextarea'],
      ['import { useInfiniteScroll } from \'@vueuse/core\'', 'maz-ui/composables/useInfiniteScroll'],
      ['import { useWindowScroll } from \'@vueuse/core\'', 'maz-ui/composables/useScroll'],
    ])('then `%s` suggests %s', (code, suggestion) => {
      const [finding] = review(code, 'a.ts')

      expect(finding.suggestion).toContain(suggestion)
    })
  })

  describe('when date-fns formats a date with a pattern', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('import { format } from \'date-fns\'', 'a.ts')).toEqual([])
    })
  })

  describe('when the imports are type-only or unrelated', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('import type { DebouncedFunc } from \'lodash-es\'\nimport { ref } from \'vue\'\nimport { groupBy } from \'lodash-es\'', 'a.ts')).toEqual([])
    })
  })
})

describe('given the manual-dark-mode rule', () => {
  describe('when the color mode is handled by hand', () => {
    it('then each pattern is reported', () => {
      const code = 'document.documentElement.classList.toggle(\'dark\')\nlocalStorage.setItem(\'theme\', \'dark\')\nmatchMedia(\'(prefers-color-scheme: dark)\')'

      expect(rulesOf(code, 'a.ts')).toEqual(['manual-dark-mode', 'manual-dark-mode', 'manual-dark-mode'])
    })
  })

  describe('when other classes are toggled', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('el.classList.toggle(\'open\')', 'a.ts')).toEqual([])
    })
  })
})

describe('given the nuxt-auto-import rule', () => {
  const code = 'import MazBtn from \'maz-ui/components/MazBtn\'\nimport { useToast } from \'maz-ui/composables\'\nimport { useTheme } from \'@maz-ui/themes\'\nimport type { MazColor } from \'maz-ui/components\'\nimport { mazUi } from \'@maz-ui/themes\''

  describe('when the framework is nuxt', () => {
    it('then auto-imported imports are reported as info', () => {
      expect(rulesOf(code, 'a.ts', 'nuxt')).toEqual(['nuxt-auto-import', 'nuxt-auto-import', 'nuxt-auto-import'])
    })
  })

  describe('when the framework is vue', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(code, 'a.ts', 'vue')).toEqual([])
    })
  })

  describe('when the script uses the imported component', () => {
    it('then the import is kept, Nuxt only auto-imports the components of the templates', () => {
      expect(rulesOf('import MazIcon from \'maz-ui/components/MazIcon\'\nimport { MazBtn as Action } from \'maz-ui/components\'\nconst icon = () => h(MazIcon)\nconst button = () => h(Action)', 'a.ts', 'nuxt')).toEqual([])
      expect(rulesOf('import MazIcon from \'maz-ui/components/MazIcon\'\nconst name = \'x\'.MazIcon', 'a.ts', 'nuxt')).toEqual(['nuxt-auto-import'])
    })
  })
})

describe('given the missing-reference rule', () => {
  describe('when a SFC style block uses @apply without @reference', () => {
    it('then it is reported', () => {
      expect(rulesOf('<template><div /></template>\n<style scoped>\n.a { @apply flex; }\n</style>')).toEqual(['missing-reference'])
    })
  })

  describe('when the block has a @reference or the file is plain CSS', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('<style>\n@reference "../main.css";\n.a { @apply flex; }\n</style>')).toEqual([])
      expect(rulesOf('.a { @apply flex; }', 'a.css')).toEqual([])
    })
  })

  describe('when @apply contains wrong classes', () => {
    it('then the classes are checked', () => {
      expect(rulesOf('.a { @apply maz:flex bg-red-500; }', 'a.css')).toEqual(['internal-prefix', 'theme-colors'])
    })
  })
})

describe('given the pale-brand-color rule', () => {
  const preset = (base: string, colors: string): string => `import { definePreset } from '@maz-ui/themes'\nexport const brand = definePreset({ base: ${base}, overrides: { name: 'brand', colors: { ${colors} } } })\n`
  const paleRules = (code: string): string[] => rulesOf(code, 'theme.ts').filter(rule => rule === 'pale-brand-color')

  describe('when secondary is almost white in light mode', () => {
    it('then it warns that secondary is a strong brand color', () => {
      const [finding] = review(preset('\'maz-ui\'', 'light: { secondary: \'oklch(0.96 0.01 254)\' }'), 'theme.ts')

      expect(finding.rule).toBe('pale-brand-color')
      expect(finding.severity).toBe('warning')
      expect(finding.line).toBe(2)
      expect(finding.message).toContain('strong brand color')
      expect(finding.suggestion).toContain('bg-container')
    })
  })

  describe('when primary is pale in light mode', () => {
    it('then it warns about primary', () => {
      const [finding] = review(preset('mazUi', 'light: { primary: \'#eeeeee\' }'), 'theme.ts')

      expect(finding.message).toContain('`primary` (light)')
    })
  })

  describe('when a dark color is too close to the surface of the base preset', () => {
    it('then it warns for the dark mode', () => {
      expect(paleRules(preset('\'obsidian\'', 'dark: { secondary: \'oklch(0.22 0.03 254)\' }'))).toEqual(['pale-brand-color'])
    })
  })

  describe('when the override defines its own surface', () => {
    it('then the contrast is computed against it', () => {
      expect(paleRules(preset('mazUi', 'light: { surface: \'oklch(0.2 0 0)\', secondary: \'oklch(0.25 0 0)\' }'))).toEqual(['pale-brand-color'])
      expect(paleRules(preset('mazUi', 'light: { surface: \'oklch(0.2 0 0)\', secondary: \'oklch(0.9 0 0)\' }'))).toEqual([])
    })
  })

  describe('when the colors are strong, not literal or not computable', () => {
    it('then nothing is reported', () => {
      expect(paleRules(preset('mazUi', 'light: { secondary: \'oklch(0.5 0.2 300)\' }'))).toEqual([])
      expect(paleRules(preset('mazUi', 'light: { secondary: brand.secondary }'))).toEqual([])
      expect(paleRules(preset('mazUi', 'light: { secondary: \'not a color\' }'))).toEqual([])
      expect(paleRules(preset('mazUi', 'light: { surface: brand.surface, secondary: \'#fafafa\' }'))).toEqual([])
      expect(paleRules(preset('mazUi', 'light: [1]'))).toEqual([])
    })
  })

  describe('when the base is unknown', () => {
    it('then light is checked against white and dark is ignored', () => {
      expect(paleRules(preset('basePreset', 'light: { secondary: \'#f5f5f5\' }'))).toEqual(['pale-brand-color'])
      expect(paleRules(preset('basePreset', 'dark: { secondary: \'#111111\' }'))).toEqual([])
      expect(paleRules(preset('basePreset', 'light: { secondary: \'#777777\' }'))).toEqual([])
    })
  })

  describe('when the preset has no base', () => {
    it('then light is checked against white', () => {
      expect(paleRules('definePreset({ overrides: { colors: { light: { primary: "#fefefe" } } } })')).toEqual(['pale-brand-color'])
    })
  })

  describe('when the file has no definePreset', () => {
    it('then nothing is reported', () => {
      expect(paleRules('export const colors = { light: { secondary: \'#fafafa\' } }')).toEqual([])
    })
  })

  describe('when the line is ignored', () => {
    it('then nothing is reported', () => {
      const code = 'import { definePreset } from \'@maz-ui/themes\'\ndefinePreset({ base: \'mazUi\', overrides: { colors: { light: {\n// maz-ui-review-ignore pale-brand-color -- brand guideline\nsecondary: \'#fafafa\' } } } })'

      expect(paleRules(code)).toEqual([])
    })
  })
})

describe('given the type-scale rule', () => {
  describe('when a class list combines what a level of the type scale sets', () => {
    it('then it suggests the level', () => {
      const findings = review(template('<p class="mt-2 text-xs text-muted">a</p><h2 class="text-2xl font-semibold">b</h2><span class="text-xs uppercase tracking-wider text-muted">c</span><label class="text-sm font-medium">d</label>'))

      expect(findings.map(finding => finding.suggestion?.slice(0, 22))).toEqual([
        'Use `text-caption`: it',
        'Use `text-title-2`: it',
        'Use `text-overline`: i',
        'Use `text-label`: it s',
      ])
      expect(findings[0]).toMatchObject({
        rule: 'type-scale',
        severity: 'info',
        line: 2,
        column: 16,
      })
    })
  })

  describe('when a heading combines what a level of the type scale sets', () => {
    it('then it is a warning with the level', () => {
      const findings = review(template('<h2 class="text-lg font-bold">a</h2><p class="text-lg font-bold">b</p>'))

      expect(findings.map(finding => [finding.severity, finding.message])).toEqual([
        ['warning', '`text-lg font-bold` is a level of the maz-ui type scale (on a `<h2>`).'],
        ['info', '`text-lg font-bold` is a level of the maz-ui type scale.'],
      ])
      expect(findings[0].suggestion).toContain('`text-title-4`')
    })
  })

  describe('when the class list already uses a level, or only part of a combination', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<p class="text-caption text-xs text-muted">a</p><p class="text-xs">b</p><p class="tab-m:text-2xl font-bold">c</p>'))).toEqual([])
    })
  })

  describe('when the installed maz-ui has no type scale', () => {
    it('then nothing is reported', () => {
      const findings = reviewCode(template('<p class="text-xs text-muted">a</p>'), {
        filename: 'Test.vue',
        knowledge: withoutTailwind(),
      })

      expect(findings).toEqual([])
    })
  })
})

describe('given the icon-size-class rule', () => {
  describe('when a MazIcon is sized with size, w or h classes', () => {
    it('then it reports each one with the text class or the size prop', () => {
      const findings = review(template('<MazIcon icon="check" class="size-5 text-primary" /><MazIcon icon="x-mark" :class="big ? \'md:size-6\' : \'w-3\'" />'))
        .filter(finding => finding.rule === 'icon-size-class')

      expect(findings).toHaveLength(3)
      expect(findings[0].suggestion).toContain('`text-xl`')
      expect(findings[1].suggestion).toContain('`md:text-2xl`')
      expect(findings[2].suggestion).toContain('`size` prop')
    })
  })

  describe('when a MazIcon is sized with a text class or the size prop', () => {
    it('then it reports nothing', () => {
      const findings = review(template('<MazIcon icon="check" class="text-xl" /><MazIcon icon="check" size="md" /><div class="size-5" />'))

      expect(findings.filter(finding => finding.rule === 'icon-size-class')).toHaveLength(0)
    })
  })
})

describe('given the arbitrary-font-size rule', () => {
  describe('when a class hard-codes a font size', () => {
    it('then it reports it with the type scale', () => {
      const findings = review(template('<p class="text-[13px] tab-m:text-[0.9rem] text-[length:1.2em] text-[#fff]">a</p>'))

      expect(findings.filter(finding => finding.rule === 'arbitrary-font-size')).toHaveLength(3)
      expect(findings[0].suggestion).toContain('`text-title-2`')
    })

    it('then without type scale it suggests the Tailwind sizes', () => {
      const [finding] = reviewCode(template('<p class="text-[13px]">a</p>'), {
        filename: 'Test.vue',
        knowledge: withoutTailwind(),
      })

      expect(finding.suggestion).toContain('`text-xs` to `text-9xl`')
    })
  })
})

describe('given the multiple-primary-actions rule', () => {
  describe('when several solid primary buttons are siblings', () => {
    it('then it reports the second one', () => {
      const findings = review(template('<div>\n  <MazBtn>Save</MazBtn>\n  <MazBtn color="primary">Publish</MazBtn>\n</div>'))

      expect(findings).toMatchObject([
        { rule: 'multiple-primary-actions', severity: 'info', line: 4 },
      ])
    })
  })

  describe('when only one button is solid primary', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div><MazBtn>Save</MazBtn><MazBtn variant="outline">Draft</MazBtn><MazBtn color="secondary">x</MazBtn><MazBtn :color="c">y</MazBtn><MazBtn variant="soft">z</MazBtn><MazBtn fab>w</MazBtn></div><div><MazBtn>Other group</MazBtn></div>'))).toEqual([])
    })
  })

  describe('when the other buttons use a variant', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div><MazBtn>Save</MazBtn><MazBtn variant="outline">Draft</MazBtn><MazBtn variant="soft">x</MazBtn><MazBtn variant="ghost">y</MazBtn><MazBtn :variant="v">z</MazBtn></div>'))).toEqual([])
    })

    it('then a solid variant still counts as a main action', () => {
      expect(rulesOf(template('<div><MazBtn>Save</MazBtn><MazBtn variant="solid">Send</MazBtn></div>'))).toEqual(['multiple-primary-actions'])
    })
  })

  describe('when the other solid primary buttons are alternatives, full width or disabled', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div><MazBtn v-if="a">Save</MazBtn><MazBtn v-else-if="b">Publish</MazBtn><MazBtn v-else>Send</MazBtn></div><div><MazBtn loading>x</MazBtn><MazBtn disabled>y</MazBtn><MazBtn block>z</MazBtn></div>'))).toEqual([])
    })
  })
})

describe('given the background color name of shadcn', () => {
  describe('when a class uses background as a color', () => {
    it('then it points to the surface color', () => {
      const [finding] = review(template('<div class="bg-background"></div>'))

      expect(finding.rule).toBe('theme-colors')
      expect(finding.severity).toBe('warning')
      expect(finding.suggestion).toContain('`bg-surface`')
    })

    it('then text, border and variants are reported with the same fix', () => {
      const findings = review(template('<div class="text-background border-background md:hover:bg-background/50"></div>'))

      expect(findings.map(finding => finding.rule)).toEqual(['theme-colors', 'theme-colors', 'theme-colors'])
      expect(findings[2].suggestion).toContain('`md:hover:bg-surface/50`')
    })
  })

  describe('when a class only contains the word background', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div class="bg-surface bg-clip-text background-x"></div>'))).toEqual([])
    })
  })
})

describe('given the raw-icon-tag rule', () => {
  const sfc = (script: string, markup: string): string => `<script setup lang="ts">\n${script}\n</script>\n${template(markup)}`

  describe('when an icon imported from raw is used as a tag', () => {
    it('then it reports an error pointing to the static import', () => {
      const [finding] = review(sfc('import { MazTrash } from \'@maz-ui/icons/raw/MazTrash\'', '<MazTrash class="size-5" />'))

      expect(finding.rule).toBe('raw-icon-tag')
      expect(finding.severity).toBe('error')
      expect(finding.suggestion).toContain('@maz-ui/icons/static/MazTrash')
    })

    it('then an aliased import is reported too', () => {
      expect(rulesOf(sfc('import { MazTrash as Bin } from \'@maz-ui/icons/raw\'', '<Bin />'))).toEqual(['raw-icon-tag'])
    })
  })

  describe('when a raw icon is passed to an icon prop', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(sfc('import { MazTrash } from \'@maz-ui/icons/raw/MazTrash\'', '<MazBtn :icon="MazTrash">x</MazBtn>'))).toEqual([])
    })
  })

  describe('when a static or lazy icon is used as a tag or passed to an icon prop', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(sfc('import { MazTrash } from \'@maz-ui/icons/static/MazTrash\'\nimport { MazStar } from \'@maz-ui/icons/lazy/MazStar\'', '<MazTrash /><MazBtn :icon="MazStar">x</MazBtn>'))).toEqual([])
    })
  })
})

describe('given the missing-required-prop rule', () => {
  describe('when a required prop or model is missing', () => {
    it('then it lists them', () => {
      const [finding] = review(template('<MazSlider /><MazChart type="bar" />'))

      expect(finding).toMatchObject({ rule: 'missing-required-prop', severity: 'warning', line: 2 })
      expect(finding.message).toBe('MazSlider requires `v-model`.')
      expect(review(template('<MazChart />'))[0].message).toBe('MazChart requires `type`, `data`.')
    })
  })

  describe('when the props are given, bound, modeled or spread', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazSlider v-model="v" /><MazChart type="bar" :data="d" /><MazSelect v-bind="selectProps" /><MazTabsBar :items="tabs" />'))).toEqual([])
    })
  })
})

describe('given the unknown-slot-binding rule', () => {
  describe('when a destructured slot prop does not exist', () => {
    it('then it reports it with suggestions', () => {
      const findings = review(template('<MazDropdown :items="items">\n  <template #trigger="{ isOpenn, toggle, close: hide, ...rest }">x</template>\n</MazDropdown>'))

      expect(findings).toMatchObject([
        { rule: 'unknown-slot-binding', severity: 'error', line: 3 },
      ])
      expect(findings[0].suggestion).toContain('Did you mean `isOpen`')
    })

    it('then a slot prop without close name lists the slot props', () => {
      expect(review(template('<MazDropdown :items="items" #trigger="{ qwxzv }">x</MazDropdown>'))[0].suggestion).toBe('Slot props: `isOpen`, `toggle`, `close`, `open`.')
    })
  })

  describe('when the slot props exist, are kebab-case, not destructured or unknown to the docs', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazDropdown :items="items"><template #trigger="{ \'is-open\': opened, toggle = noop }">x</template><template #dropdown="props">y</template><template #default="{ anything }">z</template></MazDropdown>'))).toEqual([])
    })
  })
})

describe('given destructuredNames', () => {
  describe('when the slot props are destructured', () => {
    it('then it returns their names, without the rest', () => {
      expect(destructuredNames('{ item, index: i, active = false, nested: { a, b }, "quoted-name": q, ...rest }')).toEqual([
        'item',
        'index',
        'active',
        'nested',
        'quoted-name',
      ])
    })
  })

  describe('when the slot props are not destructured', () => {
    it('then there is no name', () => {
      expect(destructuredNames('props')).toEqual([])
    })
  })
})

describe('given the table-part-outside-table rule', () => {
  describe('when rows and cells of MazTable are in another element', () => {
    it('then each row is reported with MazTable', () => {
      const findings = review(template('<div class="overflow-x-auto">\n  <MazTableRow is-head><MazTableTitle>Name</MazTableTitle></MazTableRow>\n  <maz-table-row v-for="row in rows" :key="row.id"><MazTableCell>{{ row.name }}</MazTableCell></maz-table-row>\n</div>'))

      expect(findings.map(finding => finding.rule)).toEqual(['table-part-outside-table', 'table-part-outside-table'])
      expect(findings[0]).toMatchObject({ severity: 'warning', message: '`MazTableRow` outside of a `MazTable`: it renders a table row or cell, invalid HTML without the table.' })
      expect(findings[0].suggestion).toContain('<MazTable :headers="headers" :rows="rows">')
    })
  })

  describe('when they are in a MazTable, a table or at the root of a row component', () => {
    it.each([
      '<MazTable><MazTableRow v-for="row in rows" :key="row.id"><MazTableCell>{{ row.name }}</MazTableCell></MazTableRow></MazTable>',
      '<table><tbody><MazTableRow><MazTableCell>A</MazTableCell></MazTableRow></tbody></table>',
      '<MazTableRow><MazTableCell>A</MazTableCell></MazTableRow>',
      '<template v-if="row"><MazTableRow><MazTableCell>A</MazTableCell></MazTableRow></template>',
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).not.toContain('table-part-outside-table')
    })
  })
})

describe('given the prefer-dialog-confirm rule', () => {
  describe('when a MazDialog has a cancel and a confirm button', () => {
    it.each([
      '<MazDialog v-model="open" title="Delete?"><p>Sure?</p><template #footer="{ close }"><MazBtn color="transparent" @click="close">Cancel</MazBtn><MazBtn color="destructive" @click="remove">Delete</MazBtn></template></MazDialog>',
      '<MazDialog v-model="open"><template #footer><MazBtn @click="open = false"><span>Annuler</span></MazBtn><MazBtn @click="save">Confirmer</MazBtn></template></MazDialog>',
    ])('then %s is reported', (markup) => {
      const [finding] = review(template(markup))

      expect(finding).toMatchObject({ rule: 'prefer-dialog-confirm', severity: 'warning' })
      expect(finding.suggestion).toContain('useDialog().confirm({ title, message })')
    })
  })

  describe('when a MazDialog has other actions', () => {
    it.each([
      '<MazDialog v-model="open"><MazBtn @click="save">Save</MazBtn></MazDialog>',
      '<MazDialog v-model="open"><template #footer><MazBtn @click="open = false">Cancel</MazBtn><MazBtn @click="next">Next step</MazBtn></template></MazDialog>',
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).not.toContain('prefer-dialog-confirm')
    })
  })
})

describe('given the before-close-event rule', () => {
  describe('when a backdrop component listens to before-close', () => {
    it.each([
      '<MazDialog v-model="open" @before-close="check">Body</MazDialog>',
      '<MazDrawer v-model="open" @before-close="check">Body</MazDrawer>',
      '<MazBottomSheet v-model="open" @before-close="check">Body</MazBottomSheet>',
      '<MazBackdrop v-model="open" @before-close="check">Body</MazBackdrop>',
    ])('then %s is reported', (markup) => {
      const finding = review(template(markup)).find(item => item.rule === 'before-close-event')

      expect(finding).toMatchObject({ severity: 'warning' })
      expect(finding?.suggestion).toContain(':before-close=')
    })
  })

  describe('when the before-close prop is used', () => {
    it.each([
      '<MazDialog v-model="open" :before-close="check">Body</MazDialog>',
      '<MazDialog v-model="open" @close="done">Body</MazDialog>',
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).not.toContain('before-close-event')
    })
  })

  describe('when the before-close event is listened to', () => {
    it('then it is not reported as an unknown event too', () => {
      expect(rulesOf(template('<MazDialog v-model="open" @before-close="check">Body</MazDialog>'))).not.toContain('unknown-event')
    })
  })
})

describe('given the prefer-input-secret rule', () => {
  describe('when a password MazInput has a bullet placeholder', () => {
    it.each([
      '<MazInput v-model="key" type="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022" label="Key" />',
      '<MazInput v-model="key" type="password" placeholder="******" label="Key" />',
    ])('then %s is reported', (markup) => {
      const finding = review(template(markup)).find(item => item.rule === 'prefer-input-secret')

      expect(finding).toMatchObject({ severity: 'warning' })
      expect(finding?.suggestion).toContain('MazInputSecret')
    })
  })

  describe('when a MazInput is a regular field', () => {
    it.each([
      '<MazInput v-model="key" type="password" label="Password" />',
      '<MazInput v-model="key" type="password" placeholder="Enter your password" label="Password" />',
      '<MazInput v-model="key" placeholder="******" label="Mask" />',
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).not.toContain('prefer-input-secret')
    })
  })
})

describe('given the button-navigation rule', () => {
  describe('when a MazBtn is inside a link', () => {
    it.each([
      '<a href="/x"><MazBtn>Go</MazBtn></a>',
      '<RouterLink to="/x"><span><MazBtn>Go</MazBtn></span></RouterLink>',
      '<nuxt-link to="/x"><MazBtn>Go</MazBtn></nuxt-link>',
      '<MazLink to="/x"><MazBtn>Go</MazBtn></MazLink>',
    ])('then %s is reported', (markup) => {
      const [finding] = review(template(markup))

      expect(finding.rule).toBe('button-navigation')
      expect(finding.message).toContain('inside `<')
    })
  })

  describe('when a MazBtn navigates from its click handler', () => {
    it.each([
      '<MazBtn @click="router.push(\'/x\')">Go</MazBtn>',
      '<MazBtn @click="$router.replace({ name: \'x\' })">Go</MazBtn>',
      '<MazBtn @click="navigateTo(\'/x\')">Go</MazBtn>',
      '<MazBtn @click="window.location.href = url">Go</MazBtn>',
      '<MazBtn @click="window.open(url, \'_blank\')">Go</MazBtn>',
    ])('then %s is reported', (markup) => {
      expect(review(template(markup))[0]).toMatchObject({ rule: 'button-navigation', severity: 'warning' })
    })
  })

  describe('when the button has a link or another click handler', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazBtn to="/x">Go</MazBtn><MazBtn variant="outline" @click="save">Save</MazBtn><MazBtn variant="outline" @click="location === \'x\'">Go</MazBtn><a href="/x">Go</a>'))).toEqual([])
    })
  })
})

describe('given the prefer-open-external rule', () => {
  describe('when a MazLink as a button opens a URL from its click handler', () => {
    it.each([
      '<MazLink as="button" @click="openExternal(url)">Docs</MazLink>',
      '<MazLink as="button" @click="openUrl(\'https://x.com\')">Docs</MazLink>',
      '<MazLink as="button" @click="shell.openExternal(url)">Docs</MazLink>',
      '<MazLink as="button" @click="window.api.openExternal(url)">Docs</MazLink>',
      '<MazLink as="button" @click="open(url)">Docs</MazLink>',
      '<MazLink as="button" @click="open(item.href)">Docs</MazLink>',
      '<MazLink as="button" @click="open(\'https://x.com\')">Docs</MazLink>',
    ])('then %s is reported', (markup) => {
      expect(review(template(markup))[0]).toMatchObject({ rule: 'prefer-open-external', severity: 'warning' })
    })
  })

  describe('when the link keeps its href, is not a button or runs another handler', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazLink href="https://x.com">Docs</MazLink><MazLink @click="openExternal(url)">Docs</MazLink><MazLink as="button" @click="save()">Save</MazLink><MazLink as="button" @click="dialog.open()">Open</MazLink><MazLink as="button" @click="reopen()">Open</MazLink><MazLink as="button" @click="open()">Menu</MazLink><MazLink as="button" @click="open(menuId)">Menu</MazLink>'))).toEqual([])
    })
  })
})

describe('given the input-label rule', () => {
  describe('when a form field has no accessible name', () => {
    it('then it reports it', () => {
      expect(review(template('<MazInput v-model="v" />'))).toMatchObject([
        { rule: 'input-label', severity: 'warning' },
      ])
      expect(rulesOf(template('<MazSelect v-model="v" :options="o" /><MazTextarea v-model="t" />'))).toEqual(['input-label', 'input-label'])
    })
  })

  describe('when the field is named, spread, inside a label or not a form field', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<MazInput label="Name" /><MazInput top-label="Name" /><MazInput placeholder="Search" /><MazInput :aria-label="t" /><MazInput id="name" /><MazInput v-bind="field" /><label>Name <MazInput /></label><MazCheckbox v-model="c">Accept</MazCheckbox>'))).toEqual([])
      expect(rulesOf(template('<MazDatePicker v-model="d" inline /><MazDatePicker v-model="d"><template #trigger="{ isOpen }"><MazBtn>{{ isOpen }}</MazBtn></template></MazDatePicker><MazTextarea v-model="t"><template #label>Comment</template></MazTextarea>'))).toEqual([])
    })
  })
})

describe('given the native-dialog rule', () => {
  describe('when the script opens a dialog of the browser', () => {
    it('then alert, confirm and prompt are reported', () => {
      expect(rulesOf('alert(\'Saved\')\nif (window.confirm(\'Delete?\')) remove()\nconst name = prompt(\'Name\')', 'a.ts')).toEqual(['native-dialog', 'native-dialog', 'native-dialog'])
    })
  })

  describe('when the name is a method or defined by the file', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('toast.alert(\'x\')\ndialog.confirm()\nfunction confirm() {}\nconfirm()', 'a.ts')).toEqual([])
      expect(rulesOf('import { prompt } from \'./ai\'\nprompt(\'x\')', 'a.ts')).toEqual([])
    })
  })
})

describe('given the hand-written helpers', () => {
  describe('when the script re-implements a helper or a composable of maz-ui', () => {
    it.each([
      ['new Intl.NumberFormat(\'fr-FR\', { style: \'currency\', currency: \'EUR\' }).format(n)', 'prefer-utils', 'warning', 'formatCurrency'],
      ['price.toLocaleString(\'en-US\', { style: \'currency\', currency: \'USD\' })', 'prefer-utils', 'warning', 'formatCurrency'],
      ['date.toLocaleDateString(\'fr-FR\')', 'prefer-utils', 'warning', 'formatDate'],
      ['new Intl.RelativeTimeFormat(\'en\').format(-1, \'day\')', 'prefer-utils', 'warning', 'useRelativeTime'],
      ['await new Promise(resolve => setTimeout(resolve, 300))', 'prefer-utils', 'warning', 'sleep'],
      ['clearTimeout(timer)\ntimer = setTimeout(search, 300)', 'prefer-utils', 'warning', 'debounce'],
      ['setTimeout(() => { copied.value = false }, 2000)', 'prefer-utils', 'info', 'debounce'],
      ['if (JSON.stringify(form) !== JSON.stringify(initial)) save()', 'prefer-utils', 'warning', 'isEqual'],
      ['const token = document.cookie.split(\'; \')', 'prefer-utils', 'warning', 'getCookie'],
      ['const slug = title.normalize(\'NFD\').replace(/[\\u0300-\\u036F]/g, \'\')', 'prefer-utils', 'warning', 'normalizeString'],
      ['const script = document.createElement(\'script\')', 'prefer-utils', 'info', 'ScriptLoader'],
      ['textarea.style.height = textarea.scrollHeight + \'px\'', 'prefer-ecosystem', 'info', 'TextareaAutogrow'],
      ['function onClick(event) {\n  if (!menu.value.contains(event.target))\n    open.value = false\n}\ndocument.addEventListener(\'click\', onClick)', 'prefer-ecosystem', 'warning', 'vClickOutside'],
      ['window.addEventListener(\'resize\', onResize)', 'prefer-ecosystem', 'warning', 'useBreakpoints'],
      ['const mobile = window.matchMedia(\'(max-width: 768px)\')', 'prefer-ecosystem', 'warning', 'useBreakpoints'],
      ['document.addEventListener(\'visibilitychange\', onChange)', 'prefer-ecosystem', 'warning', 'useUserVisibility'],
      ['const observer = new MutationObserver(onMutation)', 'prefer-ecosystem', 'warning', 'useMutationObserver'],
      ['const observer = new ResizeObserver(onResize)', 'prefer-ecosystem', 'warning', 'useResizeObserver'],
      ['zone.addEventListener(\'drop\', onDrop)', 'prefer-ecosystem', 'warning', 'useDropzone'],
      ['el.addEventListener(\'touchstart\', onStart)', 'prefer-ecosystem', 'info', 'useSwipe'],
      ['const names = new Intl.DisplayNames([\'en\'], { type: \'region\' })', 'prefer-ecosystem', 'warning', 'useDisplayNames'],
      ['const ctx = inject(KEY)\nif (!ctx)\n  throw new Error(\'Missing\')', 'prefer-ecosystem', 'warning', 'useInjectStrict'],
      ['export const isSaving = ref(false)', 'prefer-ecosystem', 'warning', 'useWait'],
      ['await navigator.clipboard.writeText(url)', 'prefer-ecosystem', 'warning', 'useClipboard'],
      ['await navigator.clipboard.writeText(id)', 'prefer-ecosystem', 'warning', 'MazBtnClipboard'],
      ['new Intl.NumberFormat(\'en\', { notation: \'compact\' }).format(n)', 'prefer-utils', 'info', 'formatNumber'],
      ['items.filter(item => item.name.toLowerCase().includes(query))', 'prefer-ecosystem', 'info', 'useFuzzySearch'],
      ['if (typeof window === \'undefined\') return', 'prefer-utils', 'info', 'isClient'],
      ['const locale = navigator.language', 'prefer-utils', 'info', 'getBrowserLocale'],
      ['const timer = setInterval(() => { remaining.value-- }, 1000)', 'prefer-ecosystem', 'warning', 'useTimer'],
      ['window.addEventListener(\'mousemove\', reset)\nwindow.addEventListener(\'keydown\', reset)\ntimer = setTimeout(logout, 60000)', 'prefer-ecosystem', 'warning', 'useIdleTimeout'],
      ['const observer = new IntersectionObserver(onIntersect)', 'prefer-ecosystem', 'warning', 'useIntersectionObserver'],
      ['window.addEventListener(\'scroll\', onScroll, { passive: true })', 'prefer-ecosystem', 'warning', 'useScroll'],
      ['document.body.style.overflow = \'hidden\'', 'prefer-ecosystem', 'warning', 'useScrollLock'],
      ['lock = await navigator.wakeLock?.request(\'screen\')', 'prefer-ecosystem', 'warning', 'useWakeLock'],
      ['const visible = ref(false)\nfunction onScroll() { visible.value = window.scrollY > 400 }\nfunction top() { window.scrollTo({ top: 0, behavior: \'smooth\' }) }', 'prefer-ecosystem', 'warning', 'MazBtnScroll'],
      ['const label = name.charAt(0).toUpperCase() + name.slice(1)', 'prefer-utils', 'warning', 'upperFirst'],
      ['const label = name[0].toUpperCase() + name.slice(1)', 'prefer-utils', 'warning', 'upperFirst'],
      ['const key = name.replace(/([a-z])([A-Z])/g, \'$1-$2\').toLowerCase()', 'prefer-utils', 'warning', 'kebabCase'],
      ['const key = name.replace(/-(\\w)/g, (_, c) => c.toUpperCase())', 'prefer-utils', 'warning', 'camelCase'],
      ['const message = error instanceof Error ? error.message : String(error)', 'prefer-utils', 'warning', 'getErrorMessage'],
      ['const ios = /iPad|iPhone|iPod/.test(navigator.userAgent)', 'prefer-utils', 'warning', 'isIos'],
      ['const ios = navigator.userAgent.includes(\'iPhone\')', 'prefer-utils', 'warning', 'isIos'],
      ['const pwa = window.matchMedia(\'(display-mode: standalone)\').matches', 'prefer-utils', 'warning', 'isStandaloneMode'],
      ['const reduced = window.matchMedia(\'(prefers-reduced-motion: reduce)\').matches', 'prefer-ecosystem', 'warning', 'useReducedMotion'],
      ['const query = matchMedia(\'(orientation: landscape)\')', 'prefer-ecosystem', 'warning', 'useMediaQuery'],
      ['window.addEventListener(\'online\', onOnline)', 'prefer-ecosystem', 'warning', 'useEventListener'],
      ['window.addEventListener(\'blur\', onBlur)', 'prefer-ecosystem', 'warning', 'useWindowFocus'],
      ['document.addEventListener(\'fullscreenchange\', onChange)', 'prefer-ecosystem', 'warning', 'useEventListener'],
      ['if (event.key === \'k\' && (event.metaKey || event.ctrlKey)) openPalette()', 'prefer-ecosystem', 'warning', 'useShortcut'],
      ['function onKeydown(e: KeyboardEvent) {\n  const mod = e.ctrlKey || e.metaKey\n}', 'prefer-ecosystem', 'warning', 'useShortcut'],
      ['const isMac = navigator.platform.includes(\'Mac\')', 'prefer-utils', 'info', 'isApple'],
      ['const isMac = /Mac/.test(navigator.userAgent)', 'prefer-utils', 'info', 'isApple'],
      ['const label = Math.floor(seconds / 60) + \':\' + String(seconds % 60).padStart(2, \'0\')', 'prefer-utils', 'warning', 'formatDuration'],
      ['const flag = String.fromCodePoint(...[...code].map(c => 127397 + c.charCodeAt(0)))', 'prefer-utils', 'warning', 'countryCodeToUnicodeFlag'],
      ['const src = \'https://flagcdn.com/fr.svg\'', 'prefer-utils', 'warning', 'getCountryFlagUrl'],
      ['const response = await fetch(\'https://ipapi.co/json\')', 'prefer-utils', 'info', 'fetchLocaleIp'],
      ['const pretty = JSON.stringify(data, null, 2)', 'prefer-utils', 'info', 'formatJson'],
      ['const ids = list.filter(Boolean)', 'prefer-utils', 'info', 'truthyFilter'],
      ['if (Date.now() - last < 200) return', 'prefer-utils', 'info', 'throttle'],
      ['let attempts = 0\nconst timer = setInterval(() => { if (ready() || ++attempts > 10) clearInterval(timer) }, 100)', 'prefer-utils', 'info', 'checkAvailability'],
      ['const minutes = Math.ceil(text.split(/\\s+/).length / 200)', 'prefer-ecosystem', 'warning', 'useReadingTime'],
      ['const id = \'field-\' + Math.random().toString(36).slice(2)', 'prefer-ecosystem', 'info', 'useId'],
      ['const container = document.createElement(\'div\')\ndocument.body.appendChild(container)\nrender(h(Popup), container)', 'prefer-ecosystem', 'info', 'useMountComponent'],
      ['function open(image) {\n  image.requestFullscreen()\n}', 'prefer-ecosystem', 'info', 'vFullscreenImg'],
      ['const viewport = \'width=device-width, maximum-scale=1\'', 'prefer-utils', 'info', 'preventIosInputZoom'],
    ])('then `%s` is reported', (code, rule, severity, suggestion) => {
      const [finding] = review(code, 'a.ts')

      expect(finding).toMatchObject({ rule, severity })
      expect(finding.suggestion).toContain(suggestion)
    })
  })

  describe('when a state is reset after a delay cleared by hand', () => {
    it('then only the hand-written debounce is reported', () => {
      expect(rulesOf('clearTimeout(timer)\ntimer = setTimeout(() => { copied.value = false }, 2000)', 'a.ts')).toEqual(['prefer-utils'])
    })
  })

  describe('when a module without filename shares a loading state', () => {
    it('then it is reported', () => {
      expect(reviewCode('export const isSaving = ref(false)', { knowledge: getKnowledge() }).map(finding => finding.rule)).toEqual(['prefer-ecosystem'])
    })
  })

  describe('when a click handler opens a link in a new tab with Cmd or Ctrl', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('function onClick(e: MouseEvent) {\n  if (e.metaKey || e.ctrlKey) openInNewTab()\n}', 'a.ts')).toEqual([])
    })
  })

  describe('when a date is padded next to a division by 60', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('const hours = Math.floor(total / 60)\nconst day = String(date.getDate()).padStart(2, \'0\')', 'a.ts')).toEqual([])
    })
  })

  describe('when the code already uses the composables for events and media queries', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('useEventListener(window, \'online\', onOnline)\nconst { matches } = useMediaQuery(\'(min-width: 10px)\')\nuseShortcut(\'mod+k\', open)\nconst ok = event.ctrlKey && event.shiftKey\nconst minutes = Math.floor(total / 60)', 'a.ts')).toEqual([])
    })
  })

  describe('when a module shares a loading state under another name or with a type', () => {
    it.each([
      'export const isUserLoading = ref<boolean>(false)',
      'export const userLoading = shallowRef(false)',
      'const fetchingProjects = ref()',
    ])('then `%s` is reported with useWait', (code) => {
      const [finding] = review(code, 'a.ts')

      expect(finding).toMatchObject({ rule: 'prefer-ecosystem', severity: 'warning' })
      expect(finding.suggestion).toContain('`useWait()`')
    })
  })

  describe('when a module boolean is reset in a finally', () => {
    it('then it is reported as a loading state', () => {
      const code = 'export const user = ref<User>()\nexport const ready = ref<boolean>(false)\nexport async function loadUser() {\n  ready.value = true\n  try {\n    user.value = await fetchUser()\n  }\n  finally {\n    ready.value = false\n  }\n}'
      const findings = review(code, 'a.ts')

      expect(findings.map(finding => finding.rule)).toEqual(['prefer-ecosystem'])
      expect(findings[0].message).toContain('reset in a `finally`')
    })

    it('then a loading name is reported once', () => {
      expect(rulesOf('export const loading = ref(false)\nexport async function load() {\n  try { await f() }\n  finally { loading.value = false }\n}', 'a.ts')).toEqual(['prefer-ecosystem'])
    })
  })

  describe('when a module boolean is not reset in a finally', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('export const open = ref(false)\nexport function toggle() {\n  open.value = !open.value\n}', 'a.ts')).toEqual([])
    })
  })

  describe('when a loading state is local to a component or a composable', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('<script setup lang="ts">\nconst loading = ref(false)\n</script>')).toEqual([])
      expect(rulesOf('export function useSave() {\n  const loading = ref(false)\n  return { loading }\n}', 'a.ts')).toEqual([])
    })
  })

  describe('when an element checks its children without a document listener', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('function onFocusOut(event) {\n  if (!panel.value.contains(event.target))\n    close()\n}', 'a.ts')).toEqual([])
    })
  })

  describe('when the script uses the helpers', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('const label = title.toUpperCase()\nconst message = error.message\nconst full = document.documentElement.requestFullscreen()\nconst app = createApp(App)\nconst ok = Date.now() - start\nsetInterval(poll, 5000)\nel.addEventListener(\'mousemove\', onMove)\nsetTimeout(done, 100)\nclearTimeout(timer)', 'a.ts')).toEqual([])
    })
  })
})

describe('given the deprecated-api rule', () => {
  describe('when main.ts installs the plugins that the composables no longer need', () => {
    it('then each one is reported with the option of MazUi that takes its options', () => {
      const findings = review('import { ToastPlugin } from \'maz-ui/plugins/toast\'\napp.use(ToastPlugin, { position: \'top\' })\napp.use(DialogPlugin)\napp.use(WaitPlugin)\napp.use(AosPlugin)', 'main.ts').filter(finding => finding.rule === 'deprecated-api')

      expect(findings.map(finding => finding.line)).toEqual([2, 3, 4])
      expect(findings[0]?.message).toBe('`ToastPlugin` is deprecated and removed in v6: `useToast()` works without it.')
      expect(findings[0]?.suggestion).toContain('`app.use(MazUi, { theme, toast: { ... } })`')
      expect(findings[2]?.suggestion).toBe('Remove `app.use(WaitPlugin)`.')
    })
  })

  describe('when the code reads a deprecated $maz property', () => {
    it('then it is reported with its composable', () => {
      const findings = review('const { $mazToast } = useNuxtApp()\n$mazToast.success(\'Saved\')', 'a.ts').filter(finding => finding.rule === 'deprecated-api')

      expect(findings).toHaveLength(2)
      expect(findings[0]?.suggestion).toContain('`useToast()`')
    })
  })

  describe('when a Nuxt config enables the deprecated plugins option', () => {
    it('then the option is reported, and the plugins of Nuxt are left alone', () => {
      const code = 'export default defineNuxtConfig({ plugins: [\'~/plugins/a\'], mazUi: { plugins: { toast: { position: \'top\' }, wait: true } } })'

      expect(rulesOf(code, 'nuxt.config.ts').filter(rule => rule === 'deprecated-api')).toHaveLength(1)
      expect(rulesOf(code, 'config.ts')).not.toContain('deprecated-api')
    })
  })

  describe('when the installed maz-ui is older and its composables need their plugin', () => {
    it('then the plugins are not reported', () => {
      const findings = reviewCode('app.use(ToastPlugin)\nconst { $mazWait } = useNuxtApp()', { knowledge: withLegacyPlugins(), filename: 'main.ts' })

      expect(findings.map(finding => finding.rule)).not.toContain('deprecated-api')
    })
  })

  describe('when the code uses the composables', () => {
    it('then nothing is reported', () => {
      expect(rulesOf('const toast = useToast()\nconst wait = useWait()\napp.use(MazUi, { theme, toast: { position: \'top\' } })', 'a.ts')).not.toContain('deprecated-api')
    })
  })
})

describe('given the prefer-markdown rule', () => {
  describe('when MazMarkdownEditor is fixed on its preview', () => {
    it('then it is reported with MazMarkdown as the fix', () => {
      const finding = review(template('<MazMarkdownEditor v-model="text" mode="preview" />')).find(item => item.rule === 'prefer-markdown')

      expect(finding).toMatchObject({ severity: 'warning' })
      expect(finding?.suggestion).toContain('<MazMarkdown :content="markdown" />')
    })
  })

  describe('when MazMarkdownEditor edits the markdown', () => {
    it.each([
      '<MazMarkdownEditor v-model="text" />',
      '<MazMarkdownEditor v-model="text" mode="split" />',
      '<MazMarkdownEditor v-model="text" :mode="mode" />',
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).not.toContain('prefer-markdown')
    })
  })

  describe('when v-html renders the output of marked', () => {
    it.each([
      '<div v-html="marked(text)" />',
      '<article class="prose" v-html="marked.parse(text)" />',
      '<span v-html="marked.parseInline(text)" />',
    ])('then %s is reported', (markup) => {
      const finding = review(template(markup)).find(item => item.rule === 'prefer-markdown')

      expect(finding).toMatchObject({ severity: 'warning' })
      expect(finding?.suggestion).toContain('MazMarkdown')
    })
  })

  describe('when v-html renders something else', () => {
    it.each([
      '<div v-html="html" />',
      '<div v-html="sanitize(html)" />',
      '<div v-html="remarked" />',
    ])('then %s is not reported', (markup) => {
      expect(rulesOf(template(markup))).not.toContain('prefer-markdown')
    })
  })
})

function withDeprecatedProp(): Knowledge {
  return new Knowledge(getKnowledge().fragments.map(loaded => ({
    ...loaded,
    fragment: {
      ...loaded.fragment,
      components: loaded.fragment.components.map(component => component.name === 'MazBtn'
        ? {
            ...component,
            props: component.props.map(prop => prop.name === 'outlined'
              ? { ...prop, deprecated: 'Use `variant="outline"` instead' }
              : prop),
          }
        : component),
    },
  })))
}

describe('given the deprecated-prop rule', () => {
  function reviewDeprecated(markup: string): Finding[] {
    return reviewCode(template(markup), { knowledge: withDeprecatedProp(), filename: 'Test.vue' })
  }

  describe('when a deprecated prop is set', () => {
    it.each([
      '<MazBtn outlined>Save</MazBtn>',
      '<MazBtn :outlined="true">Save</MazBtn>',
    ])('then %s is reported with the alternative', (markup) => {
      const finding = reviewDeprecated(markup).find(entry => entry.rule === 'deprecated-prop')

      expect(finding?.severity).toBe('warning')
      expect(finding?.message).toContain('`outlined` of MazBtn is deprecated')
      expect(finding?.suggestion).toBe('Use `variant="outline"` instead')
    })
  })

  describe('when only current props are set', () => {
    it('then nothing is reported', () => {
      expect(reviewDeprecated('<MazBtn color="primary">Save</MazBtn>').map(entry => entry.rule)).not.toContain('deprecated-prop')
    })
  })
})

describe('given the motion rules', () => {
  function styleBlock(css: string): string {
    return `${template('<div class="box" />')}<style scoped>\n${css}\n</style>\n`
  }

  describe('when a transition hard-codes its duration', () => {
    it('then hardcoded-motion suggests the motion tokens', () => {
      const finding = review(styleBlock('.box { transition: opacity 300ms ease; }')).find(entry => entry.rule === 'hardcoded-motion')

      expect(finding?.severity).toBe('info')
      expect(finding?.suggestion).toContain('var(--maz-motion-normal)')
    })
  })

  describe('when a transition uses the motion tokens', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(styleBlock('.box { transition: opacity var(--maz-motion-normal) var(--maz-easing-out); }'))).toEqual([])
    })
  })

  describe('when a transition animates every property', () => {
    it('then transition-all is reported', () => {
      expect(rulesOf(styleBlock('.box { transition: all var(--maz-motion-fast); }'))).toEqual(['transition-all'])
    })
  })

  describe('when a transition animates a layout property', () => {
    it('then layout-transition suggests transform and opacity', () => {
      expect(rulesOf(styleBlock('.box { transition: height var(--maz-motion-normal); }'))).toEqual(['layout-transition'])
    })
  })

  describe('when a class animates every property or hard-codes a duration', () => {
    it('then transition-all and hardcoded-motion are reported', () => {
      expect(rulesOf(template('<div class="transition-all duration-300 hover:duration-150" />'))).toEqual(['transition-all', 'hardcoded-motion', 'hardcoded-motion'])
    })
  })

  describe('when the classes use the theme durations', () => {
    it('then nothing is reported', () => {
      expect(rulesOf(template('<div class="transition-colors duration-(--duration-fast)" />'))).toEqual([])
    })
  })
})

describe('given the prefer-reveal rule', () => {
  const reviewReveal = (code: string, filename = 'Test.vue', internalSource = false) => reviewCode(code, {
    knowledge: withReveal(),
    filename,
    internalSource,
  }).filter(finding => finding.rule === 'prefer-reveal')

  describe.each([
    ['fade-up', 'slide-up'],
    ['fade-down-left', 'slide-down'],
    ['slide-right', 'slide-start'],
    ['fade-left', 'slide-end'],
    ['zoom-in-up', 'scale'],
    ['scale-in', 'scale'],
    ['zoom-out', 'fade'],
    ['flip-left', 'curtain-start'],
    ['rotate-right', 'curtain-end'],
    ['flip-up', 'curtain-up'],
    ['flip-down', 'curtain-down'],
  ])('when a template uses data-maz-aos="%s"', (aos, effect) => {
    it(`then vReveal ${effect} is proposed`, () => {
      const findings = reviewReveal(`<template>\n  <p data-maz-aos="${aos}" data-maz-aos-delay="200">Hello</p>\n</template>`)

      expect(findings).toHaveLength(1)
      expect(findings[0]?.line).toBe(2)
      expect(findings[0]?.severity).toBe('warning')
      expect(findings[0]?.suggestion).toContain(`v-reveal="'${effect}'"`)
      expect(findings[0]?.suggestion).toContain(`data-maz-reveal="${effect}"`)
    })
  })

  describe('when the script uses useAos, AosPlugin or the aos option', () => {
    it('then each one is reported with its replacement', () => {
      const code = 'import { useAos } from \'maz-ui/composables/useAos\'\nimport \'maz-ui/aos.css\'\napp.use(AosPlugin)\napp.use(MazUi, { theme, aos: { router } })\nconst aos = useAos()'
      const findings = reviewReveal(code, 'main.ts')

      expect(findings.map(finding => finding.message)).toEqual(expect.arrayContaining([
        '`useAos` is the deprecated AOS plugin (removed in v6).',
        '`AosPlugin` is deprecated (removed in v6).',
        'The `aos` option is deprecated (removed in v6).',
        '`maz-ui/aos.css` is the deprecated AOS plugin (removed in v6).',
      ]))
      expect(findings.find(finding => finding.message.startsWith('`useAos`'))?.suggestion).toContain('useReveal()')
    })

    it('then the option set to true is reported', () => {
      expect(reviewReveal('export default defineNuxtConfig({ mazUi: { aos: true } })', 'nuxt.config.ts')).toHaveLength(1)
    })

    it('then the aos option of another library is not reported', () => {
      expect(reviewReveal('export default defineConfig({ animations: { aos: { once: true } } })', 'app.config.ts')).toHaveLength(0)
    })
  })

  describe('when the installed maz-ui has no vReveal', () => {
    it('then nothing is proposed', () => {
      expect(reviewCode('<template><p data-maz-aos="fade-up">Hello</p></template>', { knowledge: withoutReveal(), filename: 'Test.vue' }).map(finding => finding.rule)).not.toContain('prefer-reveal')
    })
  })

  describe('when the code is the maz-ui repository', () => {
    it('then nothing is reported', () => {
      expect(reviewReveal('export function useAos() {}', 'useAos.ts', true)).toEqual([])
    })
  })

  describe('when a style mentions aos', () => {
    it('then nothing is reported', () => {
      expect(reviewReveal('.a { color: red; } /* useAos */', 'a.css')).toEqual([])
    })
  })

  describe('when the code uses vReveal', () => {
    it('then nothing is reported', () => {
      expect(reviewReveal('<template><p v-reveal="\'slide-up\'" data-maz-reveal="fade">Hello</p></template>')).toEqual([])
    })
  })

  describe('when the aos npm package is imported', () => {
    it('then vReveal is proposed', () => {
      const findings = review('import AOS from \'aos\'', 'main.ts').filter(finding => finding.rule === 'prefer-ecosystem')

      expect(findings[0]?.suggestion).toContain('vReveal')
    })
  })
})
