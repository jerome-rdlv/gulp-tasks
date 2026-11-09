const {globSync} = require('glob');
const fs = require('fs');
const path = require('path');

module.exports = function (glob, cwd) {
	const sprites = {};
	globSync(glob, {cwd}).forEach(dir => {
		sprites[`${dir}.svg`] = `${cwd}/${dir}/*.svg`;
	});
	return sprites;
};
