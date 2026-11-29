const getString = window.location.search;
console.log(getString);

const myInfo = new URLSearchParams(getString);
console.log(myInfo);

document.querySelector('#results').innerHTML = `<p>Appointment for ${myInfo.get('first')} and ${myInfo.get('last')}</p>
<p> proxy ${myInfo.get('ordinance')} on ${myInfo.get('date')} in the ${myInfo.get('location')} Temple</p>
<p> phone ${myInfo.get('phone')}</p>
<p> email is ${myInfo.get('email')}</p>
`;