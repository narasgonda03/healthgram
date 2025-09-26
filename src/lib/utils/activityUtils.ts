export const parseCustomDate = (dateString: string): Date => {
  try {
    console.log('Parsing date string:', dateString);
    const [datePart, timePart] = dateString.split(' ');
    const [day, month, year] = datePart.split('-').map(Number);
    const [hours, minutes] = timePart.split(':').map(Number);
    const parsedDate = new Date(Date.UTC(year, month - 1, day, hours, minutes));

    console.log('Parsed date:', parsedDate);
    console.log('Parsed timestamp:', parsedDate.getTime());

    return parsedDate;
  } catch (error) {
    console.error('Error parsing custom date:', error);
    throw new Error(`Invalid date format: ${dateString}`);
  }
};

export const isActivityEditable = (updatedAt: string): boolean => {
  try {
    console.log('=== DEBUG: Activity Editability Check ===');
    console.log('Input updatedAt:', updatedAt);
    const updatedTime = parseCustomDate(updatedAt).getTime();
    const currentTime = new Date().getTime();

    console.log('Updated time (ms):', updatedTime);
    console.log('Current time (ms):', currentTime);
    console.log('Time difference (ms):', currentTime - updatedTime);
    console.log('24 hours in ms:', 24 * 60 * 60 * 1000);

    const isEditable = currentTime - updatedTime < 24 * 60 * 60 * 1000;

    console.log('Is editable:', isEditable);
    console.log(
      'Time difference in hours:',
      (currentTime - updatedTime) / (60 * 60 * 1000)
    );
    console.log('====================================');

    return isEditable;
  } catch (error) {
    console.error('Error checking activity editability:', error);
    return false;
  }
};

export const debugActivityTime = (updatedAt: string) => {
  console.log('=== DEBUG: Activity Time Analysis ===');
  console.log('Raw updatedAt:', updatedAt);

  try {
    const date = parseCustomDate(updatedAt);
    console.log('Parsed date:', date);
    console.log('ISO string:', date.toISOString());
    console.log('Local string:', date.toString());
    console.log('UTC string:', date.toUTCString());
    console.log(
      'Time since update (hours):',
      (Date.now() - date.getTime()) / (60 * 60 * 1000)
    );
  } catch (error) {
    console.error('Error parsing date:', error);
  }

  console.log('====================================');
};
