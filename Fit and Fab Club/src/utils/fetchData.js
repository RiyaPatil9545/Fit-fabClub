export const exerciseOptions = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
    'X-RapidAPI-Key': '3098e1b6ffmsh5c4cb8e7e14b169p1227f3jsn39dff5073154'
  }
};

export const youtubeOptions = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Host': 'youtube-search-and-download.p.rapidapi.com',
    'X-RapidAPI-Key': '3098e1b6ffmsh5c4cb8e7e14b169p1227f3jsn39dff5073154'
  }
};

export const fetchData = async (url, options) => {
  try {
    console.log('Fetching data from:', url);
    
    const response = await fetch(url, options);
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    const data = await response.json();
    console.log('Data received:', Array.isArray(data) ? `${data.length} items` : 'object');
    return data;
  } catch (error) {
    console.error('Error details:', error);
    throw error;
  }
}; 