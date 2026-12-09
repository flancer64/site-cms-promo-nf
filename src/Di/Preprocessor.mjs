// @ts-check

/**
 * @namespace Host_Di_Preprocessor
 * @returns {(dependency: TeqFw_Di_Dto_DepId) => TeqFw_Di_Dto_DepId}
 */
export default function Preprocessor() {
    return (dependency) => {
        if (dependency.addressKind === 'teq' && dependency.address === 'TeqFw_Log_Formatter_Text') {
            return {...dependency, address: 'TeqFw_Log_Formatter_Json'};
        }
        return dependency;
    };
}
