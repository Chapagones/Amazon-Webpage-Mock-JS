import { addToCart, cart, loadFromStorage, removeFromCart, updateDeliveryOption } from "../../data/cart.js";

const productId = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
describe('test suite: addToCart', () => {    
    beforeEach(() => {
        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([]);
        });
        loadFromStorage();
    });

    it('adds an existing product to the cart', () => {
        localStorage.getItem.and.callFake(() => {
            return JSON.stringify([{
                productId,
                quantity: 1,
                deliveryOptionId: '1'
            }]);
        });
        loadFromStorage();

        addToCart(productId, 3);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].quantity).toEqual(4); // ✅ confirms it used the selected value
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
            productId,
            quantity: 4,
            deliveryOptionId: '1'
        }]));
    });

    it('adds a new product to the cart', () => {
        addToCart(productId, 3);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].quantity).toEqual(3); // ✅ confirms it used the selected value
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
            productId,
            quantity: 3,
            deliveryOptionId: '1'
        }]));
    });
});

describe('test suite: removeFromCart', () => {
    beforeEach(() => {
        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId,
                quantity: 1,
                deliveryOptionId: '1'
            }]);
        });
        loadFromStorage();
    });
    it('remove a productId that is in the cart', () => {
        removeFromCart(productId);
        expect(cart.length).toEqual(0);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([]));
    });

    it('remove a productId that is NOT in the cart', () => {
        removeFromCart('non-existent-product-id');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
            productId,
            quantity: 1,
            deliveryOptionId: '1'
        }]));
    });
});

describe('test suite: updateDeliveryOption', () => {
    beforeEach(() => {
        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId,
                quantity: 1,
                deliveryOptionId: '1'
            }]);
        });
        loadFromStorage();
    });

    it('update the delivery option of a product in the cart', () => {
        updateDeliveryOption(productId, '2');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].deliveryOptionId).toEqual('2');
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
            productId,
            quantity: 1,
            deliveryOptionId: '2'
        }]));
    });

    it('update the delivery option of a productId that is NOT in the cart', () => {
        updateDeliveryOption('non-existent-product-id', '2');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].deliveryOptionId).toEqual('1');
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    });

    it('does nothing if the delivery option does not exist', () => {
        updateDeliveryOption(productId, 'does-not-exist');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].quantity).toEqual(1);
        expect(cart[0].deliveryOptionId).toEqual('1');
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    });
});