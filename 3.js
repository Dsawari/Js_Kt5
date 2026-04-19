function getInfo(prices) {
  let start = 0;
  let end = 0;

  prices.forEach(price => {
    if (price.start('Цена')) start++;
    if (price.end('$')) end++;
  });

  return [start, end];
}

let prices = [ 
    'Цена товара - 1200$', 
    'Стоимость - 500$', 
    'Цена не определена', '9999',
    'Ценовая категория - больше 300$',
    'Цена за услугу 500 EUR',
    '150$',
]

console.log(getInfo(prices));
