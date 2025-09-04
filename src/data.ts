export const importedData = {
  categoryElements: [
    {
      id: 10,
      title: 'Обязательные для всех',
      isRequired: false,
      description: 'Документы, обязательные для всех сотрудников без исключения',
      childElements: [
        {
          id: 11,
          title: 'Паспорт',
          isRequired: true,
          description: 'Для всех',
        },
        {
          id: 21,
          title: 'ИНН',
          isRequired: true,
          description: 'Для всех',
        },
      ],
    },
    {
      id: 20,
      title: 'Обязательные для трудоустройства',
      isRequired: false,
      description:
        'Документы, без которых невозможно трудоустройство человека на какую бы то ни было должность в компании вне зависимости от граж',
      childElements: [],
    },
    {
      id: 30,
      title: 'Специальные',
      isRequired: false,
      description:
        'Документы, без которых невозможно трудоустройство человека на какую бы то ни было должность в компании вне зависимости от граж',
      childElements: [],
    },
  ],
  nonCategoryElements: [
    {
      id: 12,
      title: 'Тестовое задание кандидата',
      isRequired: false,
      description:
        'Россия, Белоруссия, Украина, администратор филиала, повар-сушист, повар-пиццмейкер, повар горячего цеха',
    },
    {
      id: 13,
      title: 'Трудовой договор',
      isRequired: false,
      description: '',
    },
    {
      id: 14,
      title: 'Мед. книжка',
      isRequired: false,
      description: '',
    },
  ],
}
