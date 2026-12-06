const ALLOWED_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789 ';

const slugify = (text) => text
    .toLowerCase()
    .normalize('NFD')
    .split('')
    .filter((char) => ALLOWED_CHARS.includes(char))
    .join('')
    .split(' ')
    .filter((word) => word !== '')
    .join('-');
    // .replace(/[^a-z0-9 ]/g, '')

console.log(slugify('Add a database or other storage') === 'add-a-database-or-other-storage');
console.log(slugify('  Cruz   blanca  ') === 'cruz-blanca');
console.log(slugify('OLL: 2 pasos') === 'oll-2-pasos');
console.log(slugify('Método principiante') === 'metodo-principiante');
console.log(slugify('¿Qué es la notación?') === 'que-es-la-notacion');
console.log(slugify('Ñandú') === 'nandu');
console.log(slugify("Sexy move (R U R' U')") === 'sexy-move-r-u-r-u');