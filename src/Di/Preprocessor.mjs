// @ts-check

/**
 * @namespace Host_Di_Preprocessor
 * @returns {(dependency: TeqFw_Di_Dto_DepId, context: TeqFw_Di_Container_ResolutionContext) => TeqFw_Di_Dto_DepId}
 */
export default function Preprocessor() {
    return (dependency, context) => {
        if (dependency.addressKind === 'teq' && dependency.address === 'TeqFw_Log_Formatter_Text'
            && context.parent?.address === 'TeqFw_Log_Console_Writer') {
            return {...dependency, address: 'Host_Log_Formatter'};
        }
        return dependency;
    };
}
