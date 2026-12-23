using Base;
using CommunicationBase;
using CommunicationBase.Dtos;
using CommunicationBase.Interfaces;
using Fluid;
using Fluid.Values;

namespace Communication.Infrastructure.EmailGenerator.Strategies
{
    public class RandomUniqueStrategy : IFluidFunction
    {
        private readonly List<string> _used = [];

        public string TitleKey => "Fluid_functions.80303.title";

        public string? DescriptionKey => "Fluid_functions.80303.description";

        public string Invoker => "randomUnique";

        public Func<FunctionArguments, FluidContext, FluidValue> Method =>
                (args, ctx) => Handle(args,
                            ctx.GetProperty<List<UserData>>("receivers"),
                            ctx.GetProperty<UserData>("receiver"),
                            ctx.GetProperty<UserData>("sender"),
                            ctx.Context);

        private FluidValue Handle(FunctionArguments arguments, List<UserData> receivers, UserData receiver, UserData sender, TemplateContext templateContext)
        {
            int maxIterator = arguments.Count * 3, i = 0;

            var alreadyUsed = true;

            var item = string.Empty;

            while (i < maxIterator && alreadyUsed)
            {
                item = GetRandom(arguments, receivers, receiver, templateContext);

                alreadyUsed = _used.Contains(item);
                i++;
            }

            _used.Add(item);
            return StringValue.Create(item);
        }

        private string GetRandom(FunctionArguments arguments, List<UserData> receivers, UserData receiver, TemplateContext templateContext)
        {
            var rand = Random.Shared;

            if (arguments.HasNamed(receiver.Login))
            {
                var perReceiver = arguments[receiver.Login];
                var valuesPerReceiver = perReceiver.ToStringValue(templateContext)
                                                   .Split(";", StringSplitOptions.RemoveEmptyEntries);
                if (valuesPerReceiver.Length == 0)
                    return string.Empty;

                return valuesPerReceiver[rand.Next(valuesPerReceiver.Length)];
            }

            var namedArguments = arguments.Names.Select(x => arguments[x].ToStringValue(templateContext));
            var values = arguments.Values
                                    .Select(x => x.ToStringValue(templateContext))
                                    .Where(x => !namedArguments.Contains(x))
                                    .ToList();

            if (values.Count == 0)
                return string.Empty;

            return values[rand.Next(values.Count)];
        }
    }
}

