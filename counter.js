
let counter = 1000 * 60 * 20; // na początek nabij counter 20 minut
let workTime = true; // worktime ustaw na true bo będzie najpierw odliczanie 20 minut do zera

export function setupCounter(element) {
  return setInterval(() => {
    counter -= 1000; // z każdą sekundą interwału zmieniaj counter o sekundę (1000 milisecund mniej)
    const sec = Math.floor(counter / 1000 % 60); // dzielimy counter przez tysiąc i otrzymujemy ilość sekund, tą ilośc robimy module 60 i mam resztę z pozostałych minut czyli ile sekund zostało po podzieleniu na minuty
    const min = Math.floor(counter / 1000/60); // dzielimy counter przez tysiąc otrzymujemy ilość sekund, następnie dzielimy te sekundy na 60 i otrzymujemy ile to minut
    element.innerHTML = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, 0)}`; // dodajemy co sekundę (bo na tyle jest interval do elementu)
    if(counter <= 0) { // jeżeli counter się skończył to uzupełnił jak poniżej: 
    if(workTime) {
      counter = 1000 * 60 * 20; // reset do 20 minut (counter = 120000) [60 sekund * 20 czyli 20 minut]
    } else {
      counter = 1000 * 20; // reset do 20 sekund (counter = 20000 [czyli 20 sekuncd]) 
      workTime = false;
    }
   }
  }, 1000)
}

export function resetCounter(element) {
  counter = 1000 * 60 * 20;
  const sec = counter / 1000 % 60;
  const min = Math.floor(counter / 1000/60);
  element.innerHTML = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}