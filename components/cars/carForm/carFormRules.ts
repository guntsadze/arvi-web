const LAST_YEAR = new Date().getFullYear() + 1;

const isYear = (text: string) => {
  const year = Number(text);
  return Number.isInteger(year) && year >= 1900 && year <= LAST_YEAR;
};

/** The same limits the API checks, so that a mistake shows next to its field. */
export const carFormRules = {
  make: { required: "აირჩიე მარკა" },
  model: { required: "აირჩიე მოდელი" },
  year: {
    required: "ჩაწერე წელი",
    validate: (text: string) => isYear(text) || `1900-დან ${LAST_YEAR}-მდე`,
  },
  fuelType: { required: "აირჩიე საწვავი" },
  transmission: { required: "აირჩიე გადაცემათა კოლოფი" },
  engineVolume: {
    pattern: { value: /^\d{1,2}(\.\d{1,3})?$/, message: "არასწორი მოცულობა" },
  },
  wholeNumber: {
    pattern: { value: /^\d{1,7}$/, message: "ჩაწერე მთელი რიცხვი" },
  },
  licensePlate: {
    pattern: {
      value: /^[A-Za-zა-ჰ]{2}-\d{3}-[A-Za-zა-ჰ]{2}$/,
      message: "ფორმატი: XX-000-XX",
    },
  },
};
