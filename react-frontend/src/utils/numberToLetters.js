export function numberToFrenchWords(number) {
    if (isNaN(number) || number === null) return '';

    const unites = ['', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze', 'Treize', 'Quatorze', 'Quinze', 'Seize', 'Dix-Sept', 'Dix-Huit', 'Dix-Neuf'];
    const dizaines = ['', 'Dix', 'Vingt', 'Trente', 'Quarante', 'Cinquante', 'Soixante', 'Soixante-Dix', 'Quatre-Vingts', 'Quatre-Vingt-Dix'];

    function convertTriple(n) {
        let res = '';
        const c = Math.floor(n / 100);
        const rest = n % 100;

        if (c === 1) res += 'Cent ';
        else if (c > 1) {
            res += unites[c] + ' Cent' + (rest === 0 ? 's ' : ' ');
        }

        if (rest > 0) {
            if (rest < 20) {
                res += unites[rest] + ' ';
            } else {
                let d = Math.floor(rest / 10);
                let u = rest % 10;
                
                if (d === 7 || d === 9) {
                    d--;
                    u += 10;
                }

                let dizaineStr = dizaines[d];
                if (d === 8 && u === 0) {
                    dizaineStr = 'Quatre-Vingts';
                } else if (d === 8) {
                    dizaineStr = 'Quatre-Vingt';
                }

                res += dizaineStr;
                
                if (u > 0) {
                    if (u === 1 && d !== 8) { 
                        res += ' et Un ';
                    } else if (u === 11 && d === 6) { 
                        res += ' et Onze ';
                    } else {
                        res += ' ' + unites[u] + ' ';
                    }
                } else {
                    res += ' ';
                }
            }
        }
        return res.trim();
    }

    if (number === 0) return 'Zéro';

    const parts = [
        { value: Math.floor(number / 1000000000) % 1000, name: 'Milliard' },
        { value: Math.floor(number / 1000000) % 1000, name: 'Million' },
        { value: Math.floor(number / 1000) % 1000, name: 'Mille' },
        { value: number % 1000, name: '' }
    ];

    let result = '';
    
    parts.forEach(part => {
        if (part.value > 0) {
            if (part.name === 'Mille' && part.value === 1) {
                result += 'Mille ';
            } else {
                result += convertTriple(part.value) + ' ' + part.name;
                if (part.name !== '' && part.name !== 'Mille' && part.value > 1) {
                    result += 's';
                }
                result += ' ';
            }
        }
    });

    return result.replace(/\s+/g, ' ').trim();
}

export function formatDirhamsCentimes(amount) {
    if (isNaN(amount) || amount === null) return '';
    
    const parts = Number(amount).toFixed(2).split('.');
    const dirhams = parseInt(parts[0], 10);
    const centimes = parseInt(parts[1], 10);
    
    let result = '';
    
    if (dirhams === 0) {
        result += 'Zéro Dirham';
    } else {
        result += numberToFrenchWords(dirhams) + (dirhams === 1 ? ' Dirham' : ' Dirhams');
    }
    
    if (centimes > 0) {
        result += ' et ' + numberToFrenchWords(centimes) + (centimes === 1 ? ' Centime' : ' Centimes');
    }
    
    return result;
}
