function mdc(...numbers) {
    if (numbers.length === 0) { return null; }
    
    let result = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        let a = Math.abs(result);
        let b = Math.abs(numbers[i]);

        while (b) {
            let temp = a; 
            a = b;  
            b = temp % b;
        }

        result = a;
    }

    return result;
}
function mmc(...numbers) {
    if (numbers.length === 0) { return null; }
    
    for (num of numbers) {
        if (!Number.isInteger(num) || typeof num !== 'number') { return null; }
    }

    let result = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        result = (result * numbers[i]) / mdc(result, numbers[i]);
    }
    
    return Math.abs(result);
}
