import { createLibrary } from '@openuidev/vue-lang';
import { Button } from '../../ui/button/openui-vue';
import { Input, InputClear, InputGroup } from '../../ui/input/openui-vue';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../ui/tooltip/openui-vue';
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '../../ui/select/openui-vue';

export const library = createLibrary({
  root: 'Button',
  components: [Button, Input, InputGroup, InputClear, Tooltip, TooltipTrigger, TooltipContent, Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue],
});
