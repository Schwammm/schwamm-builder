const InteractiveBuilder = require('./lib/interactiveBuilder');
const PaymentBuilder = require('./lib/paymentBuilder');
const OtherBuilder = require('./lib/otherBuilder');
const RichBuilder = require('./lib/richBuilder');
const A2uiBuilder = require('./lib/a2uiBuilder');
const { parseSelection, handleSelection } = require('./lib/selection');

module.exports = {
    InteractiveBuilder,
    PaymentBuilder,
    OtherBuilder,
    RichBuilder,
    A2uiBuilder,

    interactive: (opts) => new InteractiveBuilder(opts),
    payment: () => new PaymentBuilder(),
    other: () => new OtherBuilder(),
    rich: () => new RichBuilder(),
    a2ui: () => new A2uiBuilder(),

    parseSelection,
    handleSelection
};