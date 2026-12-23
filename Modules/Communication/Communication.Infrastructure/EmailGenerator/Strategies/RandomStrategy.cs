using Base;
using CommunicationBase;
using CommunicationBase.Dtos;
using CommunicationBase.Interfaces;
using Fluid;
using Fluid.Values;

namespace Communication.Infrastructure.EmailGenerator.Strategies
{
    public class RandomStrategy : IFluidFunction
    {
        public string TitleKey => "Fluid_functions.80302.title";

        public string? DescriptionKey => "Fluid_functions.80302.description";

        public string Invoker => "random";

        public Func<FunctionArguments, FluidContext, FluidValue> Method =>
                (args, ctx) => Handle(args,
                            ctx.GetProperty<List<UserData>>("receivers"),
                            ctx.GetProperty<UserData>("receiver"),
                            ctx.GetProperty<UserData>("sender"),
                            ctx.Context);

        private FluidValue Handle(FunctionArguments arguments, List<UserData> receivers, UserData receiver, UserData sender, TemplateContext templateContext)
        {
            var rand = Random.Shared;

            if (arguments.HasNamed(receiver.Login))
            {
                var perReceiver = arguments[receiver.Login];
                var valuesPerReceiver = perReceiver.ToStringValue(templateContext)
                                                   .Split(";", StringSplitOptions.RemoveEmptyEntries);
                if (valuesPerReceiver.Length == 0)
                    return StringValue.Create(string.Empty);

                return StringValue.Create(valuesPerReceiver[rand.Next(valuesPerReceiver.Length)]);
            }

            var namedArguments = arguments.Names.Select(x => arguments[x].ToStringValue(templateContext));
            var values = arguments.Values
                                    .Select(x => x.ToStringValue(templateContext))
                                    .Where(x => !namedArguments.Contains(x))
                                    .ToList();

            if (values.Count == 0)
                return StringValue.Create(string.Empty);

            return StringValue.Create(values[rand.Next(values.Count)]);
        }
    }
}