function IsFridayToday() {
  let today = new Date().getDay();

  if (today === 5) {
    console.log('зачилься, сегодня пятница');
  } else if (today === 4) {
    console.log('потерпи чутка, завтра пятница');
  } else if (today === 6) {
    console.log('пятница была вчера, голова не болит?');
  } else {
    let days = 5 - today;

    if (days < 0) {
      days = days + 7;
    }

    let word = 'дней';
    if (days === 1) word = 'день';
    if (days >= 2 && days <= 4) word = 'дня';

    console.log('пятница будет через ' + days + ' ' + word);
  }
}

IsFridayToday();