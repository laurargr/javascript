function classifyDate(dataParam) {
   if (dataParam === undefined) {
      return null
   }

   const currentData = new Date();

   const dataYear = dataParam.getFullYear();
   const currentYear = currentData.getFullYear();

   if (dataYear < currentYear) {
      return "ancient";
   }

   if (dataParam.getTime() < currentData.getTime()) {
      return "past";
   }

   if (dataYear > currentYear) {
      return "distant future";
   }

   if (dataParam.getTime() > currentData.getTime()) {
      return "future";
   }

}
