import {
  apply,
  template,
  move,
  url,
  chain,
  mergeWith,
  Rule,
  Tree,
} from '@angular-devkit/schematics';

import { strings } from '@angular-devkit/core';

export function cleanModule(options: any): Rule {
  return (tree: Tree) => {
    const name = options.name;
    const target = `src/modules/${name}`;

    const templateSource = apply(url('./files'), [
      template({
        ...strings,
        name,
        Name: strings.classify(name),
      }),
      move(target),
    ]);

    return chain([mergeWith(templateSource)]);
  };
}
