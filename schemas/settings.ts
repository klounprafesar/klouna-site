import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'settings',
  title: 'Настройки сайта',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Заголовок сайта' }),
    defineField({ name: 'description', type: 'text', title: 'Описание' }),
    defineField({ name: 'ogImage', type: 'image', title: 'OG-изображение' }),
    defineField({
      name: 'socials',
      title: 'Соцсети',
      type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'title', type: 'string', title: 'Название' },
        { name: 'url', type: 'url', title: 'URL' },
      ]}],
    }),
  ],
})
