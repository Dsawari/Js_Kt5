let phones = [ 
    '590.423.4568', 
    '650.124.7234', 
    '650.507.9879', 
    '011.44.1343.529268', 
    '011.44.1344.478968', 
    '011.44.1644.429267', 
    '11.44.1343.52', 
    '11.44.1643.52'
];

let result = phones.map(phone => {
    let lastDotcom = phone.lastIndexOf('.');
    
    let start = phone.slice(0, lastDotcom + 1);
    let firstDigit = phone[lastDotcom + 1];
    
    return start + firstDigit + '****';
});

console.log(result);