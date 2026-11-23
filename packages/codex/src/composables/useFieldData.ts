import { Ref, ComputedRef, SetupContext, inject, ref, computed } from 'vue';
import useComputedDisabled from './useComputedDisabled';
import { ValidationStatusType } from '../types';
import {
	FieldInputIdKey,
	FieldDescriptionIdKey,
	FieldHelpTextIdKey,
	FieldValidationMessageIdKey,
	FieldStatusKey
} from '../constants';

/**
 * Compute data based on whether it's provided by a Field component or bound to the component.
 *
 * This function returns computed values for disabled, status, and id that take into account a
 * value provided by a parent Field component and a value bound directly to the component as a prop
 * or attribute. It makes decisions about which to prioritize based on the type of data. See inline
 * code comments for details.
 *
 * It also returns values for the `aria-describedby` and `aria-invalid` attributes of the input.
 *
 * @param disabledProp The disabled prop ref
 * @param statusProp The status prop ref
 * @param idAttr The id attribute ref
 * @param attrs Attributes from context, used to merge existing `aria-describedby` values
 *
 * @return An object of computed data for disabled, status, id, aria-describedby and aria-invalid
 */
export default function useFieldData(
	disabledProp: Ref<boolean>,
	statusProp?: Ref<ValidationStatusType>,
	idAttr?: string,
	attrs?: SetupContext[ 'attrs' ]
) : {
	computedDisabled: ComputedRef<boolean>,
	computedStatus: ComputedRef<ValidationStatusType>,
	computedInputId: ComputedRef<string|undefined>,
	computedAriaDescribedby: ComputedRef<string|undefined>,
	computedAriaInvalid: ComputedRef<boolean|undefined>
} {
	// disabled: Return true if either the disabled prop or provided disabled value is true.
	const computedDisabled = useComputedDisabled( disabledProp );

	// status: Return the status prop if it's not 'default', otherwise return the provided status,
	// defaulting to 'default'.
	const providedStatus = inject( FieldStatusKey, ref<ValidationStatusType>( 'default' ) );
	const computedStatus = computed( () => {
		if ( statusProp?.value && statusProp.value !== 'default' ) {
			return statusProp.value;
		}

		return providedStatus.value;
	} );

	// id: Return the provided ID if there is one. If not, return the ID attribute.
	const providedId = inject( FieldInputIdKey, undefined );
	const computedInputId = computed( () => providedId?.value ?? idAttr );

	// aria-describedby: Combine the attribute bound to the component (if any) with the IDs
	// provided by a parent Field (description, help text, validation message).
	const providedDescriptionId = inject( FieldDescriptionIdKey, undefined );
	const providedHelpTextId = inject( FieldHelpTextIdKey, undefined );
	const providedValidationMessageId = inject( FieldValidationMessageIdKey, undefined );
	const computedAriaDescribedby = computed( () => [
		attrs?.[ 'aria-describedby' ] as string|undefined,
		providedDescriptionId?.value,
		providedHelpTextId?.value,
		providedValidationMessageId?.value
	].filter( Boolean ).join( ' ' ) || undefined );

	// aria-invalid: Keep a consumer-set aria-invalid when the status isnt 'error', and
	// return true when the computed status is 'error'.
	const computedAriaInvalid = computed( () => computedStatus.value === 'error' ?
		true :
		attrs?.[ 'aria-invalid' ] as boolean|undefined );

	return {
		computedDisabled,
		computedStatus,
		computedInputId,
		computedAriaDescribedby,
		computedAriaInvalid
	};
}
