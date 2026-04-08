import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const MoraiLogo = ({ size = 32 }: { size?: number }) => {
    return (
        <View style={{ width: size, height: size }}>
            <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
                {/* Left leg (Green accent) */}
                <Path
                    d="M20 80L20 25"
                    stroke="#22C55E"
                    strokeWidth="16"
                    strokeLinecap="round"
                />
                {/* Right side body (Blue) */}
                <Path
                    d="M20 25L50 55L80 25V80"
                    stroke="#1E60BF"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Svg>
        </View>
    );
};

export default MoraiLogo;
