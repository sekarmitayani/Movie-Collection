
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import {MovieExplanation} from '../../components/MovieComponent'

const DetailMovieScreen = (props) => {
  const { route } = props;
  const { movie } = route.params; // Get the movie object passed from navigation

  return (
    <View style={styles.mainContainer}>
      <ScrollView>
        <View style={styles.movieContainer}>
          <View style={styles.middle}>
            <Image
              style={styles.image}
              source={{ uri: movie.imageLink }}
            />

            <View style={styles.titleContainer}>
              <Text style={styles.title}>{movie.title}</Text>
            </View>
          </View>

          <MovieExplanation name="Release year" value={movie.year} />
          <MovieExplanation name="Starring" value={movie.starring} />
          <MovieExplanation name="Description" value={movie.description} />
          <MovieExplanation name="Viewers" value={movie.viewers} />
          <MovieExplanation name="Rating" isRating={true} rating={movie.rating} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'row',
    margin: 8
  },
  movieContainer: {
    margin: 8,
    padding: 8
  },
  middle: {
    alignItems: 'center'
  },
  titleContainer: {
    marginTop: 8,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: 200,
    height: 300,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: '#ffbe7bff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 8,
    backgroundColor: 'salmon',
    borderRadius: 10,
    color: '#ffbe7bff'
  },

});

export default DetailMovieScreen;
