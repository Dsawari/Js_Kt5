function kingSayd(str) {
  if (str.start('Король (Максим Денисович) сказал:')) {
    console.log(str);
  } else {
    console.log('Король (Максим Денисович) сказал: ' + str);
  }
}

kingSayd('сегодня хорошая погода');