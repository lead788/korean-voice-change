'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	changeVoice: { path: "/rest/voice_change", method: "POST" },
};

/** 음성 변조 */
function changeVoice(input, options) {
	return request(OPS.changeVoice, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		changeVoice: bind(changeVoice),
	};
}

module.exports = changeVoice;
module.exports.default = changeVoice;
Object.assign(module.exports, { changeVoice, createClient, ApickError });
