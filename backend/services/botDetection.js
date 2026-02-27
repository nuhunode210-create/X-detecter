function analyzeBotLikelihood(profileData) {
  const indicators = {
    highFollowerFollowingRatio: false,
    highPostFrequency: false,
    lowEngagement: false,
    newAccount: false,
    noBio: false
  };

  let botScore = 0;

  // Check 1: High Follower/Following Ratio (typical of bots)
  // Bots often follow many accounts but have few followers
  const followerFollowingRatio = parseFloat(profileData.followerFollowingRatio);
  if (followerFollowingRatio < 0.5) {
    // Account follows more than it's followed
    indicators.highFollowerFollowingRatio = true;
    botScore += 20;
  } else if (followerFollowingRatio > 10) {
    // Unusually high ratio could indicate bought followers
    botScore += 15;
  }

  // Check 2: High Posting Frequency (possible spam bot)
  const postsPerDay = parseFloat(profileData.postsPerDay);
  if (postsPerDay > 50) {
    // More than 50 posts per day is suspicious
    indicators.highPostFrequency = true;
    botScore += 25;
  } else if (postsPerDay > 20) {
    botScore += 15;
  } else if (postsPerDay > 10) {
    botScore += 5;
  }

  // Check 3: Low Engagement Rate
  const engagement = profileData.engagement;
  const engagementRate = parseFloat(engagement.engagementRate);
  
  // Low engagement with many posts suggests bot-like behavior
  if (engagementRate < 0.5 && postsPerDay > 2) {
    indicators.lowEngagement = true;
    botScore += 20;
  } else if (engagementRate < 1 && postsPerDay > 5) {
    botScore += 15;
  }

  // Check 4: New Account (accounts less than 30 days old)
  const accountAge = profileData.accountAge;
  const isNewAccount = accountAge.includes('day');
  if (isNewAccount) {
    const days = parseInt(accountAge);
    if (days < 30) {
      indicators.newAccount = true;
      botScore += 15;
    }
  }

  // Check 5: No Bio (common for bots)
  if (!profileData.bio || profileData.bio.trim().length === 0) {
    indicators.noBio = true;
    botScore += 10;
  }

  // Check 6: Unusual follower/following numbers
  const followers = profileData.followers;
  const following = profileData.following;
  
  if (following > 5000 && followers < 1000) {
    botScore += 20; // Likely a bot following spree
  }

  // Check 7: Suspicious engagement patterns
  if (engagement.avgLikes < 5 && followers > 10000) {
    botScore += 15; // High followers but very low engagement
  }

  // Cap the score at 100
  botScore = Math.min(botScore, 100);

  // Generate explanation based on indicators
  const explanation = generateExplanation(indicators, botScore, profileData);

  return {
    score: botScore,
    explanation,
    indicators
  };
}

function generateExplanation(indicators, score, profileData) {
  if (score >= 75) {
    return 'This account shows multiple bot-like characteristics. Exercise caution when interacting with it.';
  }
  
  if (score >= 50) {
    const reasons = [];
    if (indicators.highFollowerFollowingRatio) reasons.push('unusual follower ratio');
    if (indicators.highPostFrequency) reasons.push('frequent posting');
    if (indicators.lowEngagement) reasons.push('low engagement');
    if (indicators.newAccount) reasons.push('new account age');
    
    return `This account exhibits some bot-like patterns: ${reasons.join(', ')}.`;
  }
  
  if (score >= 25) {
    const reasons = [];
    if (indicators.noBio) reasons.push('missing bio');
    if (indicators.newAccount) reasons.push('recently created');
    
    if (reasons.length > 0) {
      return `This account has a few characteristics worth noting: ${reasons.join(' and ')}.`;
    }
    return 'This account appears mostly normal with minor unusual patterns.';
  }
  
  return 'This account appears to be a legitimate user with normal activity patterns.';
}

module.exports = {
  analyzeBotLikelihood
};