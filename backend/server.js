const express = require('express');
const cors = require('cors');
const scrapeService = require('./services/scrapeService');
const botDetection = require('./services/botDetection');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/analyze', async (req, res) => {
  try {
    const { handle } = req.body;

    if (!handle || typeof handle !== 'string') {
      return res.status(400).json({ error: 'Invalid handle provided' });
    }

    const cleanHandle = handle.trim().replace(/^@/, '');

    if (!cleanHandle || cleanHandle.length === 0) {
      return res.status(400).json({ error: 'Handle cannot be empty' });
    }

    if (!/^[a-zA-Z0-9_]{1,15}$/.test(cleanHandle)) {
      return res.status(400).json({ error: 'Invalid X handle format' });
    }

    // Scrape X profile data
    const profileData = await scrapeService.scrapeProfile(cleanHandle);

    if (!profileData) {
      return res.status(404).json({ error: 'Profile not found or account is private' });
    }

    // Run bot detection
    const botAnalysis = botDetection.analyzeBotLikelihood(profileData);

    // Combine results
    const result = {
      handle: cleanHandle,
      name: profileData.name,
      bio: profileData.bio,
      profileImage: profileData.profileImage,
      followers: profileData.followers,
      following: profileData.following,
      totalPosts: profileData.totalPosts,
      accountAge: profileData.accountAge,
      postsPerDay: profileData.postsPerDay,
      followerFollowingRatio: profileData.followerFollowingRatio,
      engagement: profileData.engagement,
      botScore: botAnalysis.score,
      botExplanation: botAnalysis.explanation,
      indicators: botAnalysis.indicators
    };

    res.json(result);
  } catch (error) {
    console.error('Error analyzing profile:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to analyze profile. The account may be private or suspended.'
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`X Bot Detector backend running on port ${PORT}`);
});