import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

import { movieData } from '../../data/MovieData';
import { ShowMovie } from '../../components/MovieComponent';

const HomeScreen = ({ navigation }) => {
  const [showAllRecommended, setShowAllRecommended] = useState(false);

  const sortedMostViewed = useMemo(
    () => [...movieData].sort((a, b) => (b.viewers ?? 0) - (a.viewers ?? 0)),
    []
  );

  const sortedRecommended = useMemo(
    () => [...movieData].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)),
    []
  );

  // Change .slice(0, 3) to another limit or remove .slice() to show all items
  const mostViewed = sortedMostViewed.slice(0, 3);
  const recommended = showAllRecommended
    ? sortedRecommended
    : sortedRecommended.slice(0, 5);

  return (
    <View style={styles.mainContainer}>
      <FlatList
        data={recommended}
        keyExtractor={(item, index) => (item.id != null ? item.id.toString() : index.toString())}
        contentContainerStyle={styles.flatListContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text>No items in this category.</Text>
          </View>
        }
        ListHeaderComponent={
          <View>
            {/* Most Viewed Section */}
            <View style={styles.mainCategoryContainer}>
              <View style={styles.categoryContainer}>
                <Text style={styles.categoryText}>Most Viewed</Text>
              </View>
              <TouchableOpacity
                style={styles.seeAllContainer}
                onPress={() =>
                  navigation.navigate('MostViewed', {
                    movies: sortedMostViewed,
                  })
                }
              >
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={mostViewed}
              keyExtractor={(item, index) =>
                item.id != null ? item.id.toString() : `mv-${index}`
              }
              contentContainerStyle={
                mostViewed.length === 0 ? { flex: 1 } : null
              }
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text>No items in this category.</Text>
                </View>
              }
              renderItem={({ item }) => (
                <View style={styles.horizontalItem}>
                  <ShowMovie
                    item={item}
                    image={item.imageLink}
                    title={item.title}
                    viewers={item.viewers}
                    year={item.year}
                    rating={item.rating}
                    navigation={navigation}
                  />
                </View>
              )}
            />

            {/* Recommended Section Header */}
            <View style={styles.mainCategoryContainer}>
              <View style={styles.categoryContainer}>
                <Text style={styles.categoryText}>Recommended</Text>
              </View>
              <TouchableOpacity
                style={styles.seeAllContainer}
                onPress={() => setShowAllRecommended((prev) => !prev)}
              >
                <Text style={styles.seeAllText}>
                  {showAllRecommended ? 'Show Less' : 'See All'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.yearContainer}>
            <ShowMovie
              item={item}
              image={item.imageLink}
              title={item.title}
              viewers={item.viewers}
              year={item.year}
              rating={item.rating}
              navigation={navigation}
            />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  flatListContainer: {
    padding: 8,
  },
  horizontalItem: {
    marginRight: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 16,
  },
  yearContainer: {
    marginTop: 8,
    marginBottom: 8,
  },
  mainCategoryContainer: {
    marginTop: 8,
    marginLeft: 8,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryContainer: {
    flex: 1,
  },
  categoryText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  seeAllContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  seeAllText: {
    color: '#009688',
    textDecorationLine: 'underline',
  },
});

export default HomeScreen;