// === Food Delivery App: Pizza Builder ===
class Pizza {
    constructor(size, toppings, addOns, deliveryPreference) {
        this.size = size;
        this.toppings = toppings;
        this.addOns = addOns;
        this.deliveryPreference = deliveryPreference;
    }
    show() {
        return `Pizza Order:
- Size: ${this.size}
- Toppings: ${this.toppings.length ? this.toppings.join(', ') : 'None'}
- Add-ons: ${this.addOns.length ? this.addOns.join(', ') : 'None'}
- Delivery Preference: ${this.deliveryPreference}`;
    }
}
class PizzaBuilder {
    constructor() {
        this.size = 'Medium';
        this.toppings = [];
        this.addOns = [];
        this.deliveryPreference = 'Standard Delivery';
    }
    setSize(size) {
        this.size = size;
        return this;
    }
    addTopping(topping) {
        this.toppings.push(topping);
        return this;
    }
    addAddOn(addOn) {
        this.addOns.push(addOn);
        return this;
    }
    setDeliveryPreference(pref) {
        this.deliveryPreference = pref;
        return this;
    }
    build() {
        return new Pizza(this.size, this.toppings, this.addOns, this.deliveryPreference);
    }
}

// === Banking App: Loan Application Builder ===
class LoanApplication {
    constructor(customerName, loanType, interestRate, documents, approvalStages) {
        this.customerName = customerName;
        this.loanType = loanType;
        this.interestRate = interestRate;
        this.documents = documents;
        this.approvalStages = approvalStages;
    }
    show() {
        return `Loan Application:
- Customer Name: ${this.customerName}
- Loan Type: ${this.loanType}
- Interest Rate: ${this.interestRate}%
- Documents Submitted: ${this.documents.length ? this.documents.join(', ') : 'None'}
- Approval Stages: ${this.approvalStages.length ? this.approvalStages.join(' → ') : 'None'}`;
    }
}
class LoanApplicationBuilder {
    constructor() {
        this.customerName = '';
        this.loanType = 'Home Loan';
        this.interestRate = 5.5;
        this.documents = [];
        this.approvalStages = [];
    }
    setCustomerName(name) {
        this.customerName = name;
        return this;
    }
    setLoanType(type) {
        this.loanType = type;
        return this;
    }
    setInterestRate(rate) {
        this.interestRate = rate;
        return this;
    }
    addDocument(doc) {
        this.documents.push(doc);
        return this;
    }
    addApprovalStage(stage) {
        this.approvalStages.push(stage);
        return this;
    }
    build() {
        return new LoanApplication(this.customerName, this.loanType, this.interestRate, this.documents, this.approvalStages);
    }
}

// === E-commerce App: Customized Laptop Builder ===
class Laptop {
    constructor(ram, storage, graphicsCard, warranty) {
        this.ram = ram;
        this.storage = storage;
        this.graphicsCard = graphicsCard;
        this.warranty = warranty;
    }
    show() {
        return `Customized Laptop:
- RAM: ${this.ram}
- Storage: ${this.storage}
- Graphics Card: ${this.graphicsCard}
- Warranty: ${this.warranty}`;
    }
}
class LaptopBuilder {
    constructor() {
        this.ram = '16GB';
        this.storage = '512GB SSD';
        this.graphicsCard = 'Integrated';
        this.warranty = '2 Years';
    }
    setRAM(ram) {
        this.ram = ram;
        return this;
    }
    setStorage(storage) {
        this.storage = storage;
        return this;
    }
    setGraphicsCard(graphics) {
        this.graphicsCard = graphics;
        return this;
    }
    setWarranty(warranty) {
        this.warranty = warranty;
        return this;
    }
    build() {
        return new Laptop(this.ram, this.storage, this.graphicsCard, this.warranty);
    }
}

// === Ride-Hailing App: Ride Booking Builder ===
class RideBooking {
    constructor(pickup, drop, vehicleType, time, paymentMethod) {
        this.pickup = pickup;
        this.drop = drop;
        this.vehicleType = vehicleType;
        this.time = time;
        this.paymentMethod = paymentMethod;
    }
    show() {
        return `Ride Booking:
- Pickup Location: ${this.pickup}
- Drop Location: ${this.drop}
- Vehicle Type: ${this.vehicleType}
- Pickup Time: ${this.time || 'ASAP'}
- Payment Method: ${this.paymentMethod}`;
    }
}
class RideBookingBuilder {
    constructor() {
        this.pickup = '';
        this.drop = '';
        this.vehicleType = 'Economy';
        this.time = '';
        this.paymentMethod = 'Cash';
    }
    setPickup(location) {
        this.pickup = location;
        return this;
    }
    setDrop(location) {
        this.drop = location;
        return this;
    }
    setVehicleType(type) {
        this.vehicleType = type;
        return this;
    }
    setTime(time) {
        this.time = time;
        return this;
    }
    setPaymentMethod(method) {
        this.paymentMethod = method;
        return this;
    }
    build() {
        return new RideBooking(this.pickup, this.drop, this.vehicleType, this.time, this.paymentMethod);
    }
}

// === Event Listeners and UI Logic ===

// Pizza Builder UI
document.getElementById('build-pizza-btn').addEventListener('click', () => {
    const size = document.getElementById('pizza-size').value;
    const toppingsEls = document.querySelectorAll('#pizza-toppings input[type=checkbox]:checked');
    const addOnsEls = document.querySelectorAll('#pizza-addons input[type=checkbox]:checked');
    const deliveryPref = document.getElementById('delivery-preference').value;

    const builder = new PizzaBuilder().setSize(size).setDeliveryPreference(deliveryPref);
    toppingsEls.forEach(el => builder.addTopping(el.value));
    addOnsEls.forEach(el => builder.addAddOn(el.value));

    const pizza = builder.build();
    document.getElementById('pizza-output').textContent = pizza.show();
});

// Loan Application UI
document.getElementById('build-loan-btn').addEventListener('click', () => {
    const name = document.getElementById('customer-name').value.trim() || 'Anonymous';
    const loanType = document.getElementById('loan-type').value;
    const interestRate = parseFloat(document.getElementById('interest-rate').value) || 5.5;
    const docsEls = document.querySelectorAll('#loan-documents input[type=checkbox]:checked');
    const stagesEls = document.querySelectorAll('#loan-approval-stages input[type=checkbox]:checked');

    const builder = new LoanApplicationBuilder()
        .setCustomerName(name)
        .setLoanType(loanType)
        .setInterestRate(interestRate);

    docsEls.forEach(el => builder.addDocument(el.value));
    stagesEls.forEach(el => builder.addApprovalStage(el.value));

    const loanApp = builder.build();
    document.getElementById('loan-output').textContent = loanApp.show();
});

// Laptop Builder UI
document.getElementById('build-laptop-btn').addEventListener('click', () => {
    const ram = document.getElementById('laptop-ram').value;
    const storage = document.getElementById('laptop-storage').value;
    const graphics = document.getElementById('laptop-graphics').value;
    const warranty = document.getElementById('laptop-warranty').value;

    const builder = new LaptopBuilder()
        .setRAM(ram)
        .setStorage(storage)
        .setGraphicsCard(graphics)
        .setWarranty(warranty);

    const laptop = builder.build();
    document.getElementById('laptop-output').textContent = laptop.show();
});

// Ride Booking UI
document.getElementById('build-ride-btn').addEventListener('click', () => {
    const pickup = document.getElementById('pickup-location').value.trim() || 'Unknown';
    const drop = document.getElementById('drop-location').value.trim() || 'Unknown';
    const vehicleType = document.getElementById('vehicle-type').value;
    const time = document.getElementById('ride-time').value;
    const paymentMethod = document.getElementById('payment-method').value;

    const builder = new RideBookingBuilder()
        .setPickup(pickup)
        .setDrop(drop)
        .setVehicleType(vehicleType)
        .setTime(time)
        .setPaymentMethod(paymentMethod);

    const ride = builder.build();
    document.getElementById('ride-output').textContent = ride.show();
});