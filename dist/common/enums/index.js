"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SYS_USER_REALATION = exports.ON_MODEL = exports.SYS_REACTION = exports.SYS_PROVIDER = exports.SYS_GENDER = exports.SYS_ROLE = void 0;
var SYS_ROLE;
(function (SYS_ROLE) {
    SYS_ROLE[SYS_ROLE["user"] = 0] = "user";
    SYS_ROLE[SYS_ROLE["asmin"] = 1] = "asmin";
})(SYS_ROLE || (exports.SYS_ROLE = SYS_ROLE = {}));
var SYS_GENDER;
(function (SYS_GENDER) {
    SYS_GENDER[SYS_GENDER["male"] = 0] = "male";
    SYS_GENDER[SYS_GENDER["female"] = 1] = "female";
})(SYS_GENDER || (exports.SYS_GENDER = SYS_GENDER = {}));
var SYS_PROVIDER;
(function (SYS_PROVIDER) {
    SYS_PROVIDER[SYS_PROVIDER["system"] = 0] = "system";
    SYS_PROVIDER[SYS_PROVIDER["google"] = 1] = "google";
})(SYS_PROVIDER || (exports.SYS_PROVIDER = SYS_PROVIDER = {}));
var SYS_REACTION;
(function (SYS_REACTION) {
    SYS_REACTION[SYS_REACTION["like"] = 0] = "like";
    SYS_REACTION[SYS_REACTION["love"] = 1] = "love";
    SYS_REACTION[SYS_REACTION["sad"] = 2] = "sad";
    SYS_REACTION[SYS_REACTION["angery"] = 3] = "angery";
    SYS_REACTION[SYS_REACTION["haha"] = 4] = "haha";
    SYS_REACTION[SYS_REACTION["wow"] = 5] = "wow";
    SYS_REACTION[SYS_REACTION["support"] = 6] = "support";
})(SYS_REACTION || (exports.SYS_REACTION = SYS_REACTION = {}));
var ON_MODEL;
(function (ON_MODEL) {
    ON_MODEL["Post"] = "Post";
    ON_MODEL["Comment"] = "comment";
    ON_MODEL["Real"] = "Real";
    ON_MODEL["Story"] = "Story";
})(ON_MODEL || (exports.ON_MODEL = ON_MODEL = {}));
var SYS_USER_REALATION;
(function (SYS_USER_REALATION) {
    SYS_USER_REALATION["FRIEND"] = "friend";
    SYS_USER_REALATION["FAMILY"] = "family";
    SYS_USER_REALATION["WORK"] = "work";
    SYS_USER_REALATION["STUDY"] = "study";
    SYS_USER_REALATION["PARTNER"] = "partner";
    SYS_USER_REALATION["OTHER"] = "other";
})(SYS_USER_REALATION || (exports.SYS_USER_REALATION = SYS_USER_REALATION = {}));
