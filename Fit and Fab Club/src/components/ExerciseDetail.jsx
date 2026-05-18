import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { exerciseOptions, fetchData, youtubeOptions } from '../utils/fetchData';
import Detail from './Detail';
import ExerciseVideos from './ExerciseVideos';
import SimilarExercises from './SimilarExercises';
import Loader from './Loader';

const ExerciseDetail = () => {
  const [exerciseDetail, setExerciseDetail] = useState({});
  const [exerciseVideos, setExerciseVideos] = useState([]);
  const [targetMuscleExercises, setTargetMuscleExercises] = useState([]);
  const [equipmentExercises, setEquipmentExercises] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetchExercisesData = async () => {
      setLoading(true);
      setError('');
      try {
        const exerciseDbUrl = 'https://exercisedb.p.rapidapi.com';
        const youtubeSearchUrl = 'https://youtube-search-and-download.p.rapidapi.com';

        const exerciseDetailData = await fetchData(`${exerciseDbUrl}/exercises/exercise/${id}`, exerciseOptions);
        setExerciseDetail(exerciseDetailData);

        let exerciseVideosData = {};
        try {
          exerciseVideosData = await fetchData(`${youtubeSearchUrl}/search?query=${exerciseDetailData.name}`, youtubeOptions);
          console.log('YouTube API response:', exerciseVideosData);
        } catch (err) {
          setError('Failed to load exercise videos.');
        }
        // Try to use contents, videos, or items array from the API response
        let videosArr = [];
        if (Array.isArray(exerciseVideosData.contents)) {
          videosArr = exerciseVideosData.contents;
        } else if (Array.isArray(exerciseVideosData.videos)) {
          videosArr = exerciseVideosData.videos;
        } else if (Array.isArray(exerciseVideosData.items)) {
          videosArr = exerciseVideosData.items;
        }
        setExerciseVideos(videosArr);

        const targetMuscleExercisesData = await fetchData(`${exerciseDbUrl}/exercises/target/${exerciseDetailData.target}`, exerciseOptions);
        setTargetMuscleExercises(targetMuscleExercisesData);

        const equipmentExercisesData = await fetchData(`${exerciseDbUrl}/exercises/equipment/${exerciseDetailData.equipment}`, exerciseOptions);
        setEquipmentExercises(equipmentExercisesData);
      } catch (err) {
        setError('Failed to load exercise details.');
      } finally {
        setLoading(false);
      }
    };

    fetchExercisesData();
  }, [id]);

  if (loading) return <Loader />;
  if (error) {
    return (
      <Box sx={{ p: 4, mt: 6, background: 'rgba(255,255,255,0.8)', borderRadius: 3 }}>
        <Typography variant="h5" color="#FF2625" textAlign="center">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Detail exerciseDetail={exerciseDetail} />
      <ExerciseVideos exerciseVideos={exerciseVideos} name={exerciseDetail.name} />
      <SimilarExercises targetMuscleExercises={targetMuscleExercises} equipmentExercises={equipmentExercises} />
    </Box>
  );
};

export default ExerciseDetail; 