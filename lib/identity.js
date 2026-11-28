/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（早老症 HGPS · 小早老宝 ProgeriaPal · 罕见病 #41）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（progeria-workbench-main）。
 * `API_PREFIX` 必须为包名 slug（progeria-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'progeria-workbench-main';
export const PACKAGE_NAME = '@xyb-community/progeria-workbench';
export const API_PREFIX = 'progeria';
export const HOME_DIR = 'progeria';
export const DB_FILE = 'progeria_workbench.sqlite';
export const UI_ENTRY = 'index.html';
export const DEV_PORT = 7841;
