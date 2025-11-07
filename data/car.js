class Car{
    #brand;
    #model;
    speed;
    isTrunkOpen

    constructor(carDetails){
        this.#brand = carDetails.brand;
        this.#model = carDetails.model;
        this.speed = 0;
        this.isTrunkOpen = false;
    };

    displayInfo(){
        console.log(`Car Brand: ${this.#brand}, Model: ${this.#model}, The trunk is ${this.isTrunkOpen ? 'open' : 'closed'}.`);
    }

    go(){
        if(this.isTrunkOpen === false){
            this.speed += 5;
            if(this.speed > 200){
                this.speed = 200;
            }
        }
    }

    break(){
        this.speed -= 5;
        if(this.speed < 0){
            this.speed = 0;
        }
    }

    openTrunk(){
        if(this.speed === 0){
            this.isTrunkOpen = true;
        }
    }

    closeTrunk(){
        this.isTrunkOpen = false;
    }
}

class RaceCar extends Car{
    acceleration;

    constructor(carDetails){
        super(carDetails);
        this.acceleration = carDetails.acceleration;
    }

    go(){
        this.speed += this.acceleration;
        if(this.speed > 300){
            this.speed = 300;
        }
    }

    openTrunk(){
        console.log('Race cars do not have a trunk.');
    }

    closeTrunk(){
        console.log('Race cars do not have a trunk.');
    }
}

const myCar = new Car({
    brand: "Toyota",
    model: "Corolla"
});
const anotherCar = new Car({
    brand: "Tesla",
    model: "Model 3"
});

const raceCar = new RaceCar({
    brand: "McLaren",
    model: "F1",
    acceleration: 20
});
console.log(myCar);
console.log(anotherCar);
myCar.displayInfo();
anotherCar.displayInfo();



myCar.go();
myCar.go();
console.log(`Current Speed: ${myCar.speed} km/h`);
myCar.break();
myCar.break();
console.log(`Current Speed: ${myCar.speed} km/h`);
myCar.openTrunk();
myCar.displayInfo();
anotherCar.go();
console.log(`Current Speed: ${myCar.speed} km/h`);
myCar.openTrunk();
myCar.displayInfo();
anotherCar.go();
anotherCar.go();
anotherCar.go();
anotherCar.go();
console.log(`Current Speed: ${anotherCar.speed} km/h`);
myCar.openTrunk();
console.log(`Current Speed: ${anotherCar.speed} km/h`);