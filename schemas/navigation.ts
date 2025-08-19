import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'navigation',
  title: 'Навигация',
  type: 'document',
  fields: [
    defineField({
      name: 'items',
      title: 'Пункты меню',
      type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'title', type: 'string', title: 'Заголовок' },
        { name: 'href', type: 'string', title: 'Ссылка (например /about)' },
      ]}],
    }),
  ],
})
