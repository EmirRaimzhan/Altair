let snake = prompt('What is the largest snake in the world?').toLowerCase();
if (snake === 'green anaconda' || snake === 'anaconda' || snake === 'anacoda') {
    alert('You are Correct!');
}

else if (snake === 'зелёная анаконда' || snake === 'гигантская анаконда' || snake === 'анаконда' || snake === 'анакода') {
    alert('You are Correct!')
}

else {
    alert('You are Wrong!');
}