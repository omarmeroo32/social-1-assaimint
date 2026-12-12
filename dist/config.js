"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REFRESH = exports.ACCESS = exports.emailPass = exports.emailUser = exports.ports = exports.host = exports.username = exports.passwerd = exports.mongo = exports.port = void 0;
exports.port = process.env.port;
exports.mongo = process.env.Db_Mongo_UrL;
exports.passwerd = process.env.passwerd_Redos;
exports.username = process.env.username_Redis;
exports.host = process.env.host_Redis;
exports.ports = process.env.port_Redis;
exports.emailUser = process.env.EMAIL;
exports.emailPass = process.env.PASS_EMAIL;
exports.ACCESS = process.env.ACCESS_TOKEN_SECRIT;
exports.REFRESH = process.env.REFRESHTOKEN_TOKEN_SECRIT;
//# sourceMappingURL=config.js.map