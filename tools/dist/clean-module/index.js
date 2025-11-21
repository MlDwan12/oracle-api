"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cleanModule = cleanModule;
const schematics_1 = require("@angular-devkit/schematics");
const core_1 = require("@angular-devkit/core");
function cleanModule(options) {
    return (tree) => {
        const name = options.name;
        const target = `src/modules/${name}`;
        const templateSource = (0, schematics_1.apply)((0, schematics_1.url)('./files'), [
            (0, schematics_1.template)({
                ...core_1.strings,
                name,
                Name: core_1.strings.classify(name),
            }),
            (0, schematics_1.move)(target),
        ]);
        return (0, schematics_1.chain)([(0, schematics_1.mergeWith)(templateSource)]);
    };
}
