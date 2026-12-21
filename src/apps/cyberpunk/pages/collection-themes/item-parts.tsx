import { TagChips } from '@cyberpunk/components'
import type { CollectionItem } from '@cyberpunk/content/collections'

/** An item's write-up, one section per part; a theme names the classes and the heading's prefix. */
export const ItemSections = ({
  item,
  block,
  prefix,
}: {
  item: CollectionItem
  /** The BEM block: `<block>__section` and `<block>__heading`. */
  block: string
  /** Decorative text before each heading, hidden from screen readers. */
  prefix?: string
}) =>
  item.sections.map((section) => (
    <section
      key={section.title}
      className={`${block}__section`}>
      <h3 className={`${block}__heading`}>
        {prefix && <span aria-hidden="true">{prefix}</span>}
        {section.title}
      </h3>
      {section.paragraphs.map((paragraph) => (
        <p
          key={paragraph}
          className="sheet-text">
          {paragraph}
        </p>
      ))}
    </section>
  ))

/** An item's stack and tags as chip rows in a detail list, each under the theme's own label. */
export const ItemChipRows = ({
  item,
  stackLabel,
  tagsLabel,
}: {
  item: CollectionItem
  stackLabel: string
  tagsLabel: string
}) => (
  <>
    {item.stack.length > 0 && (
      <>
        <dt>{stackLabel}</dt>
        <dd>
          <TagChips items={item.stack} />
        </dd>
      </>
    )}
    {item.tags.length > 0 && (
      <>
        <dt>{tagsLabel}</dt>
        <dd>
          <TagChips items={item.tags} />
        </dd>
      </>
    )}
  </>
)
