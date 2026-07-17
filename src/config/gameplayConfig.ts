import { GAME_WIDTH } from './gameDimensions';

export const ROAD_WIDTH = 260;
export const ROAD_CENTER_X = GAME_WIDTH / 2;
export const ROAD_LEFT_X = ROAD_CENTER_X - ROAD_WIDTH / 2;
export const ROAD_RIGHT_X = ROAD_CENTER_X + ROAD_WIDTH / 2;

export const PLAYER_HALF_WIDTH = 18;
export const PLAYER_MOVE_SPEED = 220;

export const PLAYER_MIN_X = ROAD_LEFT_X + PLAYER_HALF_WIDTH;
export const PLAYER_MAX_X = ROAD_RIGHT_X - PLAYER_HALF_WIDTH;

export const INPUT_IGNORE_TOP_HEIGHT = 64;
