import React from 'react';
import { User, Shield, MapPin, Hash, Calendar } from 'lucide-react';

// players.js - Array of player objects
const players = [
  {
    name: "Lionel Messi",
    team: "Inter Miami CF",
    nationality: "Argentina",
    jerseyNumber: 10,
    age: 36,
    imageUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=400&fit=crop"
  },
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr FC",
    nationality: "Portugal",
    jerseyNumber: 7,
    age: 38,
    imageUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=400&h=400&fit=crop"
  },
  {
    name: "Kylian Mbappé",
    team: "Real Madrid",
    nationality: "France",
    jerseyNumber: 9,
    age: 25,
    imageUrl: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=400&fit=crop"
  },
  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norway",
    jerseyNumber: 9,
    age: 24,
    imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop"
  },
  {
    name: "Kevin De Bruyne",
    team: "Manchester City",
    nationality: "Belgium",
    jerseyNumber: 17,
    age: 32,
    imageUrl: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&h=400&fit=crop"
  },
  {
    name: "Vinícius Júnior",
    team: "Real Madrid",
    nationality: "Brazil",
    jerseyNumber: 7,
    age: 23,
    imageUrl: "https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?w=400&h=400&fit=crop"
  }
];

// Player.js Component with destructured props and default props
const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  // Inline styles
  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '2px solid transparent',
    height: '100%'
  };

  const cardHoverStyle = {
    transform: 'translateY(-8px)',
    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
    borderColor: '#3b82f6'
  };

  const imageContainerStyle = {
    position: 'relative',
    height: '280px',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease'
  };

  const jerseyBadgeStyle = {
    position: 'absolute',
    top: '16px',
    right: '16px',
    backgroundColor: '#fbbf24',
    color: '#1f2937',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: 'bold',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
    border: '3px solid white'
  };

  const cardBodyStyle = {
    padding: '20px'
  };

  const nameStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '12px',
    textAlign: 'center'
  };

  const infoRowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '10px',
    padding: '8px',
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#4b5563'
  };

  const iconStyle = {
    minWidth: '20px'
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div 
      style={isHovered ? {...cardStyle, ...cardHoverStyle} : cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={imageContainerStyle}>
        <img 
          src={imageUrl} 
          alt={name}
          style={imageStyle}
        />
        <div style={jerseyBadgeStyle}>
          {jerseyNumber}
        </div>
      </div>
      
      <div style={cardBodyStyle}>
        <h3 style={nameStyle}>{name}</h3>
        
        <div style={infoRowStyle}>
          <Shield style={iconStyle} size={20} color="#3b82f6" />
          <strong>Team:</strong> {team}
        </div>
        
        <div style={infoRowStyle}>
          <MapPin style={iconStyle} size={20} color="#10b981" />
          <strong>Nationality:</strong> {nationality}
        </div>
        
        <div style={infoRowStyle}>
          <Hash style={iconStyle} size={20} color="#f59e0b" />
          <strong>Jersey:</strong> #{jerseyNumber}
        </div>
        
        <div style={infoRowStyle}>
          <Calendar style={iconStyle} size={20} color="#8b5cf6" />
          <strong>Age:</strong> {age} years old
        </div>
      </div>
    </div>
  );
};

// Default props for Player component
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "International",
  jerseyNumber: 0,
  age: 25,
  imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop"
};

// PlayersList.js Component
const PlayersList = () => {
  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    padding: '20px',
    maxWidth: '1400px',
    margin: '0 auto'
  };

  return (
    <div style={containerStyle}>
      {players.map((player, index) => (
        <Player 
          key={index}
          {...player}
        />
      ))}
    </div>
  );
};

// App.js - Root Component
export default function App() {
  const appStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '40px 20px'
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '40px',
    color: 'white'
  };

  const titleStyle = {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '12px',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
  };

  const subtitleStyle = {
    fontSize: '20px',
    opacity: 0.9
  };

  const footerStyle = {
    textAlign: 'center',
    marginTop: '40px',
    color: 'white',
    fontSize: '14px',
    opacity: 0.8
  };

  return (
    <div style={appStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>⚽ World Class Players</h1>
        <p style={subtitleStyle}>Discover the greatest football talents</p>
      </div>
      
      <PlayersList />
      
      <div style={footerStyle}>
        <p>Built with React & Love for Football 🏆</p>
      </div>
    </div>
  );
}
