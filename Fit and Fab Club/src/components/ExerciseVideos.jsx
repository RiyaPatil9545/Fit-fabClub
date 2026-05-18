import React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import Loader from './Loader';

const getVideoId = (item) => {
  if (item.video && item.video.videoId) return item.video.videoId;
  if (item.id && item.id.videoId) return item.id.videoId;
  return null;
};
const getThumbnail = (item) => {
  if (item.video && item.video.thumbnails && item.video.thumbnails[0]) return item.video.thumbnails[0].url;
  if (item.snippet && item.snippet.thumbnails && item.snippet.thumbnails.default) return item.snippet.thumbnails.default.url;
  return null;
};
const getTitle = (item) => {
  if (item.video && item.video.title) return item.video.title;
  if (item.snippet && item.snippet.title) return item.snippet.title;
  return 'Video';
};
const getChannel = (item) => {
  if (item.video && item.video.channelName) return item.video.channelName;
  if (item.snippet && item.snippet.channelTitle) return item.snippet.channelTitle;
  return '';
};

const ExerciseVideos = ({ exerciseVideos, name }) => {
  if (!exerciseVideos) return <Loader />;
  const validVideos = exerciseVideos.filter(item => getVideoId(item) && getThumbnail(item));
  if (validVideos.length === 0) {
    return (
      <Box sx={{ mt: { lg: '120px', xs: '40px' }, p: '20px', background: 'rgba(255,255,255,0.7)', borderRadius: 3 }}>
        <Typography variant="h5" color="#FF2625" textAlign="center">
          No videos found for <span style={{ textTransform: 'capitalize' }}>{name}</span>.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ marginTop: { lg: '200px', xs: '20px' }, background: 'rgba(255,255,255,0.7)', borderRadius: 3 }} p="20px">
      <Typography variant="h4" mb="33px">
        Watch <span style={{ color: '#ff2625', textTransform: 'capitalize' }}>{name}</span> exercise videos
      </Typography>
      <Stack justifyContent="flex-start" flexWrap="wrap" alignItems="center"
        sx={{
          flexDirection: { lg: 'row' },
          gap: { lg: '110px', xs: '0' }
        }}
      >
        {validVideos.slice(0, 6).map((item, index) => (
          <a
            key={index}
            className="exercise-video"
            href={`https://www.youtube.com/watch?v=${getVideoId(item)}`}
            target="_blank"
            rel="noreferrer"
          >
            <img src={getThumbnail(item)} alt={getTitle(item)} style={{ borderRadius: 8, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }} />
            <Box>
              <Typography variant="h5" color="#000">
                {getTitle(item)}
              </Typography>
              <Typography variant="h6" color="#000">
                {getChannel(item)}
              </Typography>
            </Box>
          </a>
        ))}
      </Stack>
    </Box>
  );
};

export default ExerciseVideos; 