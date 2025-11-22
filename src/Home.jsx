import React, {useState, useEffect} from 'react';

function Home() {
  const [mediaArray, setMediaArray] = useState([]);

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const response = await fetch(import.meta.env.VITE_MEDIA_API + '/media');
        const mediaData = await response.json();

        const mediaWithUsers = await Promise.all(
          mediaData.map(async (item) => {
            try {
              const userResponse = await fetch(
                import.meta.env.VITE_AUTH_API + '/users/' + item.user_id
              );

              if (!userResponse.ok) {
                console.error(
                  'Failed to fetch user:',
                  item.user_id,
                  userResponse.status
                );
                return {...item, username: 'Unknown'};
              }

              const userData = await userResponse.json();
              console.log('User data:', userData);
              return {...item, username: userData.username || 'Unknown'};
            } catch (err) {
              console.error('Error fetching user:', item.user_id, err);
              return {...item, username: 'Unknown'};
            }
          })
        );

        setMediaArray(mediaWithUsers);
        console.log('Media with users:', mediaWithUsers);
      } catch (error) {
        console.error('Error fetching media:', error);
      }
    };

    fetchMedia();
  }, []);

  return (
    <div>
      <h2>Home Component</h2>
      {mediaArray.map((media) => (
        <div key={media.media_id}>
          <strong>{media.title || media.filename}</strong> by{' '}
          {media.username || 'Unknown'}
        </div>
      ))}
    </div>
  );
}

export default Home;
