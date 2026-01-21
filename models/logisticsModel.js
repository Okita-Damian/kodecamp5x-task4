const LogisticsModel = {
  getFlight({ from, to }) {
    return {
      from,
      to,
      roundTrip: true,
      outboundFlightTimeHours: 5.5,
      returnFlightTimeHours: 5.5,
      price: 820,
    };
  },

  getHotel({ city, nights }) {
    const pricePerNight = 140;
    return {
      city,
      nights,
      pricePerNight,
      totalHotelCost: nights * pricePerNight,
    };
  },

  convertCurrency({ amount, from, to }) {
    return {
      from,
      to,
      originalAmount: amount,
      convertedAmount: amount,
    };
  },
};

module.exports = { LogisticsModel };
