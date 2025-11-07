import {formatCurrency} from '../../scripts/utils/money.js';

function formatCurrencyTest(testCase, result){
    if (formatCurrency(testCase)=== result){
        console.log('passed');
    }else{
        console.log('failed');
    }
}

console.log('test suite: formatCurrency')

console.log('converts cents into dollars');
formatCurrencyTest(2095, '20.95');
console.log('works with 0');
formatCurrencyTest(0, '0.00');
console.log('rounds up to nearest cent');
formatCurrencyTest(2000.5, '20.01');
console.log('rounds down to nearest cent');
formatCurrencyTest(2000.4, '20.00');
console.log('works with negative values');
formatCurrencyTest(-500, '-5.00');