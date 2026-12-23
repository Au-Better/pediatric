import {defineField, defineType} from 'sanity'

/**
 * Page schema. Pages form a tree: a page with a parent sits under it, and its
 * web address is built from the parents' slugs, such as /families/learn/vaccines.
 */

export default defineType({
  name: 'page',
  title: 'Page',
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
      description: 'The last part of the web address, such as "vaccines".',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'parent',
      title: 'Parent page',
      description: 'Leave empty for a top-level page.',
      type: 'reference',
      to: [{type: 'page'}],
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'tool',
      title: 'Interactive tool',
      description:
        'Shows an interactive tool on this page, below the intro. Leave empty for a regular page.',
      type: 'string',
      options: {
        list: [
          {title: 'Medical careers roadmap', value: 'careersRoadmap'},
          {title: "Children's dose calculator (Tylenol and ibuprofen)", value: 'doseCalculator'},
          {title: 'Finance: bills and loans tracker', value: 'billTracker'},
          {title: 'Finance: paycheck breakdown (where the money goes)', value: 'paycheckBreakdown'},
          {title: 'Finance: credit card guide', value: 'creditCardGuide'},
          {title: 'Finance: checking, savings, HYSAs and CDs', value: 'bankAccountsGuide'},
          {title: 'Finance: retirement accounts guide', value: 'retirementGuide'},
          {title: 'Research reviews (Pediatrics, Oct to Dec 2026)', value: 'researchReviews'},
          {title: 'Sick child guide ("My kid is sick. What do I do?")', value: 'sickChild'},
          {title: 'Medicine cabinet cards', value: 'medicineCabinet'},
          {title: 'Flu season guide for parents', value: 'fluSeason'},
          {title: 'Respiratory vaccines (RSV, flu, COVID-19, pneumococcal)', value: 'respiratoryVaccines'},
          {title: 'Vaccine safety (side effects, VAERS and VICP)', value: 'vaccineSafety'},
          {title: 'Belly pain (scrolling drawing of common causes)', value: 'bellyPain'},
          {title: 'Constipation (scrolling drawing of causes, effects and treatment)', value: 'constipation'},
          {title: 'Where to take your child (medical home, clinics, urgent care, ER; scrolling stick figures)', value: 'careOptions'},
          {title: 'Ebola (for families: the 2026 outbreak, how it spreads, signs, travel; scrolling stick figures)', value: 'ebola'},
          {title: 'Strep throat, cold or ear infection (for families: head and neck drawing; scrolling)', value: 'strepColdEar'},
          {title: 'Match Day (picture guide for parents of medical students)', value: 'matchDay'},
          {title: 'How doctors think (driving comparison; scrolling cartoon car)', value: 'howDoctorsThink'},
          {title: 'Respiratory virus counter (flu, RSV, COVID-19 this season)', value: 'respiratoryCounter'},
          {title: 'Birth control comparison', value: 'contraception'},
          {title: 'Teen privacy laws by state', value: 'teenPrivacy'},
          {title: 'Medicaid for families (with "Could your child qualify?")', value: 'medicaidFamilies'},
          {title: 'CHIP for families (with "Could your child qualify?")', value: 'chipFamilies'},
          {title: 'Medicaid for clinicians', value: 'medicaidProviders'},
          {title: 'CHIP for clinicians', value: 'chipProviders'},
        ],
      },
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
    }),
    defineField({
      name: 'menuStyle',
      title: 'Menu button style',
      description:
        "How the buttons to this page's sub-pages look. Leave empty for the standard red buttons in one column.",
      type: 'string',
      options: {
        list: [
          {title: 'Red buttons in one column', value: 'list'},
          {title: 'Red-outlined cream buttons in a two-column grid', value: 'grid'},
        ],
      },
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      parent: 'parent.title',
    },
    prepare({title, parent}) {
      return {title, subtitle: parent ? `Under ${parent}` : 'Top level'}
    },
  },
})
