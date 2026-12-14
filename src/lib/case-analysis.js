// Each entry pairs a design question with evidence that can be inspected in the case.
// Keep proposed tests in the local review guide, outside the public case copy.
export const caseAnalysis = {
  skibo: {
    clips: ['skibo-fit', 'skibo-pending'],
    ru: {
      method: 'Тестирование прототипа',
      question: 'Можно ли подобрать комплект без помощи сотрудника?',
      test: 'Сначала сравнил, как устроен выбор товаров в сервисах аренды и на маркетплейсах. Затем предложил потенциальным клиентам самостоятельно подобрать снаряжение и оформить бронь в интерактивном прототипе.',
      feedback: 'По обратной связи пересмотрел структуру экранов и последовательность шагов бронирования.',
      focus: 'От выбора до выдачи',
      title: 'Размеры выбраны. Когда можно забрать комплект?',
      detail: 'Клиент уже знает свой размер, но только сотрудник может проверить, есть ли подходящие вещи в нужном филиале на время аренды. Даже после оплаты заявка ещё ждёт подтверждения.',
      choice: 'Разделил подбор и подтверждение. В приложении сохранил параметры комплекта рядом со статусом заявки. В CRM связал заказ с остатками филиала, чтобы сотрудник мог проверить каждую вещь.',
      alt: ['Куртка L, обувь 41, рост 183 см.', 'Те же параметры в заказе со статусом «На рассмотрении».'],
      result: 'Одна заявка связывает клиента и прокат',
      scope: 'Клиент выбирает комплект до поездки. Сотрудник сверяет наличие и подтверждает заказ в CRM.',
      limit: 'Проект завершился на стадии прототипа. Данных о том, как изменилась очередь в прокате, нет.',
    },
    en: {
      method: 'Prototype testing',
      question: 'Can someone choose a full set of gear without staff help?',
      test: 'I compared product selection in rental services and marketplaces. Then I asked prospective customers to pick gear and complete a booking on their own in an interactive prototype.',
      feedback: 'Their feedback led me to revise the screen structure and the sequence of booking steps.',
      focus: 'From selection to pickup',
      title: 'The sizes are set. Is the gear ready to pick up?',
      detail: 'Riders know their size. Staff still need to check whether the right gear is available at the selected branch for that time slot. Even a paid order can be pending.',
      choice: 'I separated selection from approval. The app keeps sizes next to the booking status. In the CRM, I linked each order to branch inventory so staff can check each item.',
      alt: ['Jacket L, shoes 41, height 183 cm.', 'A pending order with the same measurements.'],
      result: 'One booking connects the rider and the rental shop',
      scope: 'Riders can choose gear before travelling. Staff can check availability and approve the booking in the CRM.',
      limit: 'The project ended at the prototype stage. Its effect on queues at the shop remains unmeasured.',
    },
  },
  kaspi: {
    ru: {
      focus: 'Сравнение сценариев',
      title: 'Зачем десять раз выбирать один и тот же тариф?',
      detail: 'Разложил выбор мест на действия. Если спрашивать тариф после каждого места, для десяти взрослых билетов понадобится десять раз выбрать кресло и ещё десять раз подтвердить тариф.',
      choice: 'Сделал взрослый тариф основным. Чтобы купить один детский билет, можно изменить только его. Для группы студентов предусмотрел смену тарифа сразу для всех.',
      result: '10 нажатий на 10 взрослых билетов',
      scope: 'В концепте каждое нажатие на свободное кресло добавляет билет. На схеме сразу видны выбранные места и текущая сумма.',
      limit: 'Это расчёт для выбора мест. Смена тарифа, выбор сеанса и оплата требуют дополнительных действий.',
    },
    en: {
      focus: 'Comparing two flows',
      title: 'Why choose the same fare ten times?',
      detail: 'I broke seat selection down into taps. Asking for a fare after every seat would mean ten seat selections and ten fare confirmations for a group of ten adults.',
      choice: 'I set adult as the default fare. A parent can change a single ticket to a child fare. A group of students can change all fares at once.',
      result: '10 taps to select 10 adult tickets',
      scope: 'In the concept, tapping an available seat adds a ticket. The seating plan shows the selected seats and a running total.',
      limit: 'This count covers seat selection only. Changing fares, choosing a showtime and paying take additional steps.',
    },
  },
  merchant: {
    clips: ['merchant-filter', 'merchant-rows'],
    ru: {
      focus: 'Разбор пакетной загрузки',
      title: 'Часть товаров загрузилась. Что делать с остальными?',
      detail: 'У одного файла сразу несколько результатов. В примере первая позиция добавлена, у второй ошибка, третью система не распознала. Общий статус файла не подскажет продавцу, какую строку исправить.',
      choice: 'Вынес фильтры над списком, а статус поставил в строку товара. Для нераспознанной позиции добавил ручной ввод. Так продавец может продолжить с конкретного товара, сохранив уже загруженные.',
      captions: ['Отбор по статусу', 'Три строки одного файла'],
      alt: ['Фильтры по распознаванию, предупреждениям и ошибкам.', 'Товар добавлен, ошибка №14 и нераспознанная позиция с кнопкой ручного ввода.'],
      result: 'Продавец может исправить одну позицию',
      scope: 'В макетах продавец находит проблемные строки через фильтр и вручную добавляет товар, который система не распознала.',
      limit: 'В том же кабинете продавец сверяет остатки по городам, принимает заказы и согласует договоры. Данные в макетах демонстрационные.',
    },
    en: {
      focus: 'Bulk upload analysis',
      title: 'Some products uploaded. What happens to the rest?',
      detail: 'One file can have several outcomes. The first item was added, the second has an error and the third could not be recognised. A single file status leaves the seller guessing which row needs work.',
      choice: 'I placed filters above the list and a status beside each item. An unrecognised product has a manual entry action, so the seller can fix that row and keep the successful uploads.',
      captions: ['Filter by status', 'Three rows from one file'],
      alt: ['Filters for recognition, warnings and errors.', 'One success, error 14 and an unrecognised product with a manual entry action.'],
      result: 'Sellers can resolve one item at a time',
      scope: 'The designs let sellers filter the list and manually add an item the system could not identify.',
      limit: 'The same workspace covers regional stock, incoming orders and contracts. The examples use illustrative data.',
    },
  },
};

export const caseSummaries = {
  b2c: {
    ru: {
      scope: 'В прототипе покупатель может переключиться с карты на счёт и сверить сумму на том же экране.',
      limit: 'Сценарий охватывает поиск товара, выбор предложения и подтверждение покупки. Для ошибки оплаты предусмотрена повторная попытка.',
    },
    en: {
      scope: 'In the prototype, buyers can switch from a card to an invoice while checking the order total on the same screen.',
      limit: 'The flow covers search, offer selection and order confirmation. Buyers can retry a failed payment.',
    },
  },
  bao: {
    ru: {
      scope: 'В корзине видно, как промокод компенсирует доставку. При оформлении можно проверить баланс и решить, тратить ли бонусы.',
      limit: 'Связал меню, программу лояльности и доставку в одном приложении. После оплаты в истории остаются состав заказа, сумма и статус.',
    },
    en: {
      scope: 'The basket shows how the promo offsets delivery. At checkout, guests can check their points balance and decide whether to spend it.',
      limit: 'I brought the menu, loyalty programme and delivery together. Order history keeps the items, amount and status available after payment.',
    },
  },
  'qalan-english': {
    ru: {
      scope: 'В приложении ребёнок может разобрать фразу в сцене, собрать её по словам и потренировать произношение.',
      limit: 'Qalan English вышел на iOS и Android. В режиме Role Play ребёнок может озвучить реплики выбранного персонажа.',
    },
    en: {
      scope: 'Children can look up a line in the scene, rebuild it word by word and practise saying it aloud.',
      limit: 'Qalan English shipped on iOS and Android. In Role Play, children can voice the lines of a character they choose.',
    },
  },
};
