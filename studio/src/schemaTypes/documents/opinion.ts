import {defineField, defineType} from 'sanity'

/**
 * Opinion piece: a signed piece of writing that shares the author's own view, shown in the
 * site's Opinion section. Each published piece gets its own web address, /opinion/<slug>, and
 * appears on the /opinion list, newest first.
 */

export default defineType({
  name: 'opinion',
  title: 'Opinion piece',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      description:
        'The last part of the web address: "why-we-still-vaccinate" makes aubetter.org/opinion/why-we-still-vaccinate.',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      initialValue: 'Jake Soens',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date',
      description: 'The date shown on the piece. The Opinion list puts the newest date first.',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      description:
        'One or two sentences shown under the title, on the Opinion list and in search results.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'relatedPages',
      title: 'Related pages',
      description: 'Pages on the site that go with this piece. They are linked at the end of it.',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'page'}]}],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  orderings: [
    {
      title: 'Date, newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      date: 'publishedAt',
      author: 'author',
      media: 'mainImage',
    },
    prepare({title, date, author, media}) {
      return {title, subtitle: [date, author].filter(Boolean).join(' · '), media}
    },
  },
})
