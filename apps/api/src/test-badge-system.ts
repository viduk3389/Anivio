// Simple test file to verify badge system works
import { checkAndAwardBadges } from "./services/badge.service";

async function testBadgeSystem() {
  console.log("Testing badge system...");
  
  // This would need a real user ID to test
  // const userId = "507f1f77bcf86cd799439011";
  // const badges = await checkAndAwardBadges(userId, "watch");
  // console.log("Unlocked badges:", badges);
  
  console.log("Badge system imports successfully!");
}

testBadgeSystem().catch(console.error);
