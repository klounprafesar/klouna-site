import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'home',
  title: 'Главная',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Хиро',
      type: 'object',
      fields: [
        { name: 'title', type: 'string', title: 'Заголовок' },
        { name: 'subtitle', type: 'string', title: 'Подзаголовок' },
        { name: 'image', type: 'image', title: 'Изображение', options: { hotspot: true } },
      ],
    }),
    defineField({
      name: 'sections',
      title: 'Блоки',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string', title: 'Заголовок' },
          { name: 'body', type: 'blockContent', title: 'Текст' },
          { name: 'image', type: 'image', title: 'Изображение', options: { hotspot: true } },
        ],
      }],
    }),
  ],
})
