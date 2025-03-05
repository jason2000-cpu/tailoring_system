import { Skeleton, Avatar, Box, Paper, Typography } from "@mui/material";

const ProfileSkeleton = () => {
  return (
    <div className="basis-1/3">
      <div className="space-y-4 md:space-y-0 flex flex-col justify-between h-full">
        
        {/* Avatar & Basic Info Skeleton */}
        <Paper elevation={3} className="flex flex-col items-center justify-center h-44 p-4">
          <Avatar sx={{ width: 50, height: 50 }}>
            <Skeleton variant="circular" width={50} height={50} />
          </Avatar>
          <Skeleton variant="text" width={120} height={20} />
          <Skeleton variant="text" width={160} height={15} />
        </Paper>

        {/* Profile Details Skeleton */}
        <Paper elevation={3} className="p-4">
          <Typography variant="h6">
            <Skeleton width={150} height={25} />
          </Typography>

          <Box className="flex flex-col mt-4 space-y-4">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="grid grid-cols-2">
                <Skeleton variant="text" width={100} height={20} />
                <Skeleton variant="text" width={140} height={20} />
              </div>
            ))}
          </Box>
        </Paper>
      </div>
    </div>
  );
};

export default ProfileSkeleton;
