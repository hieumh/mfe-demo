import ProfileApp from 'profile/App';
import type { FC } from 'react';

interface IProfileProps {}

const Profile: FC<IProfileProps> = () => {
    
    return (
        <div>
            <h1>Profile Page</h1>
            <div style={{ minHeight: '200px', border: '1px solid red' }} />
            <ProfileApp />
        </div>
    )
}

export default Profile;
