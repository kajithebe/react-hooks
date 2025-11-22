import React, {useState} from 'react';
import {useMedia} from './hooks/apiHooks'; // import the custom hook
import SingleView from './SingleView'; // make sure this exists
import MediaRow from './MediaRow'; // make sure this exists

const Home = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const {mediaArray} = useMedia(); // use the custom hook

  return (
    <>
      <SingleView item={selectedItem} setSelectedItem={setSelectedItem} />
      <table>
        <tbody>
          {mediaArray.map((mediaItem) => (
            <MediaRow
              key={mediaItem.media_id} // unique key
              item={mediaItem}
              setSelectedItem={setSelectedItem}
            />
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Home;
