import { createLibrary } from '@openuidev/react-lang';
import { Button } from '../../ui/button/openui-react';
import { Input, InputClear, InputGroup } from '../../ui/input/openui-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../ui/tooltip/openui-react';
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '../../ui/select/openui-react';
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuSeparator, MenuTrigger } from '../../ui/menu/openui-react';

export const library = createLibrary({
  root: 'Button',
  components: [Button, Input, InputGroup, InputClear, Tooltip, TooltipTrigger, TooltipContent, Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue, Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuSeparator, MenuTrigger],
});
