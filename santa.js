let user = prompt('What animals pull Santa’s sleigh?').toLowerCase();
if (user === 'reindeer' || user === 'reindeers' || user === `santa's reindeers` || user === `reindeer pull santa’s sleigh` || user === `reindeer's pull santa’s sleigh`) {
    alert('You are Correct!');
}

else if (user === 'олень' || user === 'олени' || user === 'олени Санты' || user === 'олени тянут сани Санты') {
    alert('You are Correct!');
}

else {
    alert('You are Wrong!');
}