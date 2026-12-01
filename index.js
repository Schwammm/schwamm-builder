const InteractiveBuilder = require('./lib/interactiveBuilder');
const PaymentBuilder = require('./lib/paymentBuilder');
const OtherBuilder = require('./lib/otherBuilder');
const RichBuilder = require('./lib/richBuilder');
const { parseSelection, handleSelection } = require('./lib/selection');

module.exports = {
    InteractiveBuilder,
    PaymentBuilder,
    OtherBuilder,
    RichBuilder,

    interactive: (opts) => new InteractiveBuilder(opts),
    payment: () => new PaymentBuilder(),
    other: () => new OtherBuilder(),
    rich: () => new RichBuilder(),

    parseSelection,
    handleSelection
};