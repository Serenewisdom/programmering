const kund = {
  namn: "Erik",
  bestallningar: [
    {
      artiklar: [
        { titel: "Skärm", pris: 3000 },
        { titel: "Mus", pris: 500 },
      ],
    },
  ],
};

console.log(kund.bestallningar[0].artiklar[1].pris);

let sum = 0;

kund.bestallningar[0].artiklar.forEach((artikel) => {
  sum += artikel.pris;
});

console.log(sum);

//Övning 2

const foretag = [
  {
    avdelningar: [
      {
        anstallda: [{ namn: "Anna", roll: "Utvecklare " }],
      },
    ],
  },
];

console.log(foretag[0].avdelningar[0].anstallda[0].roll);

const employedArray = foretag[0].avdelningar[0].anstallda

const writeName = (employedArray) => employedArray.map((a) => a.namn); 

const allNames = writeName(employedArray);

console.log(allNames)
